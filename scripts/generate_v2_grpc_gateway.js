#!/usr/bin/env node
"use strict";

/**
 * Deterministic generator for Secret Network v2.0 gRPC-Gateway REST clients,
 * Querier wrappers, and Msg transaction wrappers from proto/secret-v2.0.pb.
 */

const fs = require("fs");
const path = require("path");
const pb = require("protobufjs/minimal");
const descriptor = require("protobufjs/ext/descriptor");

const ROOT_DIR = path.resolve(__dirname, "..");
const DESCRIPTOR_PATH = path.join(ROOT_DIR, "proto", "secret-v2.0.pb");

const V2_MODULES = ["checkpoint", "host", "legacyunwrap", "pccs", "program", "vault"];

// Existing src/tx exports that would collide with a v2.0 Msg class name at the
// top-level barrel (src/tx/index.ts). Only MsgUpdateParams collides with
// src/tx/emergency_button.ts.
const TOP_LEVEL_TX_CLASS_ALIASES = {
  "secret.checkpoint.MsgUpdateParams": "MsgUpdateCheckpointParams",
};

const FIELD_TYPE_DOUBLE = 1;
const FIELD_TYPE_FLOAT = 2;
const FIELD_TYPE_INT64 = 3;
const FIELD_TYPE_UINT64 = 4;
const FIELD_TYPE_INT32 = 5;
const FIELD_TYPE_FIXED64 = 6;
const FIELD_TYPE_FIXED32 = 7;
const FIELD_TYPE_BOOL = 8;
const FIELD_TYPE_STRING = 9;
const FIELD_TYPE_MESSAGE = 11;
const FIELD_TYPE_BYTES = 12;
const FIELD_TYPE_UINT32 = 13;
const FIELD_TYPE_ENUM = 14;
const FIELD_TYPE_SFIXED32 = 15;
const FIELD_TYPE_SFIXED64 = 16;
const FIELD_TYPE_SINT32 = 17;
const FIELD_TYPE_SINT64 = 18;
const LABEL_REPEATED = 3;

function lcFirst(str) {
  if (!str) return str;
  // Preserve leading acronyms cleanly: OSImageMeta -> osImageMeta, KmsMembers -> kmsMembers
  const match = str.match(/^([A-Z]+)([A-Z][a-z].*)$/);
  if (match) {
    return match[1].toLowerCase() + match[2];
  }
  if (/^[A-Z]+$/.test(str)) {
    return str.toLowerCase();
  }
  return str.charAt(0).toLowerCase() + str.slice(1);
}

function ucFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Extract google.api.http (extension 72295728) GET/POST rules directly from
 * the raw FileDescriptorSet bytes.
 */
function extractHttpRoutes(rawBuf) {
  const routes = new Map();
  const r = pb.Reader.create(rawBuf);
  while (r.pos < r.len) {
    const tag = r.uint32();
    if ((tag >>> 3) === 1 && (tag & 7) === 2) {
      parseFile(r.bytes(), routes);
    } else {
      r.skipType(tag & 7);
    }
  }
  return routes;
}

function parseFile(buf, routes) {
  let pkg = "";
  const svcs = [];
  const r = pb.Reader.create(buf);
  while (r.pos < r.len) {
    const tag = r.uint32();
    const fn = tag >>> 3;
    const wt = tag & 7;
    if (fn === 2 && wt === 2) pkg = r.string();
    else if (fn === 6 && wt === 2) svcs.push(r.bytes());
    else r.skipType(wt);
  }
  for (const sbuf of svcs) parseService(pkg, sbuf, routes);
}

function parseService(pkg, buf, routes) {
  let sname = "";
  const methods = [];
  const r = pb.Reader.create(buf);
  while (r.pos < r.len) {
    const tag = r.uint32();
    const fn = tag >>> 3;
    const wt = tag & 7;
    if (fn === 1 && wt === 2) sname = r.string();
    else if (fn === 2 && wt === 2) methods.push(r.bytes());
    else r.skipType(wt);
  }
  for (const mbuf of methods) parseMethod(pkg, sname, mbuf, routes);
}

function parseMethod(pkg, sname, buf, routes) {
  let mname = "";
  let opts = null;
  const r = pb.Reader.create(buf);
  while (r.pos < r.len) {
    const tag = r.uint32();
    const fn = tag >>> 3;
    const wt = tag & 7;
    if (fn === 1 && wt === 2) mname = r.string();
    else if (fn === 4 && wt === 2) opts = r.bytes();
    else r.skipType(wt);
  }
  if (!opts) return;
  const ro = pb.Reader.create(opts);
  while (ro.pos < ro.len) {
    const tag = ro.uint32();
    const fn = tag >>> 3;
    const wt = tag & 7;
    if (fn === 72295728 && wt === 2) {
      const rh = pb.Reader.create(ro.bytes());
      while (rh.pos < rh.len) {
        const htag = rh.uint32();
        const hfn = htag >>> 3;
        const hwt = htag & 7;
        if (hfn === 2 && hwt === 2) {
          routes.set(`${pkg}.${sname}/${mname}`, { method: "GET", path: rh.string() });
        } else if (hfn === 4 && hwt === 2) {
          routes.set(`${pkg}.${sname}/${mname}`, { method: "POST", path: rh.string() });
        } else {
          rh.skipType(hwt);
        }
      }
    } else {
      ro.skipType(wt);
    }
  }
}

function buildTypeIndex(fds) {
  const map = new Map();
  for (const f of fds.file) {
    const pkg = f.package || "";
    const visit = (msgs, prefix) => {
      for (const m of msgs || []) {
        const full = prefix ? `${prefix}.${m.name}` : `.${pkg}.${m.name}`;
        map.set(full, { file: f, pkg, msg: m, tsName: full.slice(pkg.length + 2).replace(/\./g, "_") });
        if (m.nestedType && m.nestedType.length > 0) {
          visit(m.nestedType, full);
        }
      }
    };
    visit(f.messageType, "");
  }
  return map;
}

function isMapEntry(msg) {
  return Boolean(msg.options && msg.options.mapEntry);
}

function fieldTsType(field, currentPkg, typeIndex, externalImports) {
  let base;
  switch (field.type) {
    case FIELD_TYPE_DOUBLE:
    case FIELD_TYPE_FLOAT:
    case FIELD_TYPE_INT32:
    case FIELD_TYPE_UINT32:
    case FIELD_TYPE_FIXED32:
    case FIELD_TYPE_SFIXED32:
    case FIELD_TYPE_SINT32:
      base = "number";
      break;
    case FIELD_TYPE_INT64:
    case FIELD_TYPE_UINT64:
    case FIELD_TYPE_FIXED64:
    case FIELD_TYPE_SFIXED64:
    case FIELD_TYPE_SINT64:
    case FIELD_TYPE_STRING:
      base = "string";
      break;
    case FIELD_TYPE_BOOL:
      base = "boolean";
      break;
    case FIELD_TYPE_BYTES:
      // gRPC-Gateway REST JSON returns base64 strings; fetch.pb.ts accepts
      // either Uint8Array or base64 strings in request params.
      base = "Uint8Array | string";
      break;
    case FIELD_TYPE_ENUM:
      base = "number | string";
      break;
    case FIELD_TYPE_MESSAGE: {
      const target = typeIndex.get(field.typeName);
      if (!target) {
        base = "Record<string, unknown>";
      } else if (isMapEntry(target.msg)) {
        const keyField = target.msg.field.find((f) => f.number === 1);
        const valField = target.msg.field.find((f) => f.number === 2);
        const valTs = fieldTsType(valField, currentPkg, typeIndex, externalImports);
        return `{ [key: string]: ${valTs} }`;
      } else if (target.pkg === currentPkg) {
        base = target.tsName;
      } else if (target.pkg === "cosmos.base.query.v1beta1") {
        externalImports.set(
          "CosmosBaseQueryV1beta1Pagination",
          "../../cosmos/base/query/v1beta1/pagination.pb",
        );
        base = `CosmosBaseQueryV1beta1Pagination.${target.tsName}`;
      } else if (target.pkg.startsWith("secret.")) {
        const otherMod = target.pkg.slice("secret.".length);
        const alias = `Secret${ucFirst(otherMod)}Types`;
        externalImports.set(alias, `../${otherMod}/types.pb`);
        base = `${alias}.${target.tsName}`;
      } else {
        base = "Record<string, unknown>";
      }
      break;
    }
    default:
      base = "unknown";
  }

  return field.label === LABEL_REPEATED ? `${base}[]` : base;
}

function emitMessageTypes(msgs, currentPkg, typeIndex, externalImports, prefix, outLines) {
  for (const m of msgs || []) {
    if (isMapEntry(m)) continue;
    const tsName = prefix ? `${prefix}_${m.name}` : m.name;
    outLines.push(`export type ${tsName} = {`);
    for (const field of m.field || []) {
      const tsType = fieldTsType(field, currentPkg, typeIndex, externalImports);
      outLines.push(`  ${field.name}?: ${tsType};`);
    }
    outLines.push(`};`);
    outLines.push(``);
    if (m.nestedType && m.nestedType.length > 0) {
      emitMessageTypes(m.nestedType, currentPkg, typeIndex, externalImports, tsName, outLines);
    }
  }
}

function generateGrpcGatewayForModule(mod, fds, routes, typeIndex) {
  const pkg = `secret.${mod}`;
  const modFiles = fds.file.filter((f) => f.package === pkg);
  const outDir = path.join(ROOT_DIR, "src", "grpc_gateway", "secret", mod);
  fs.mkdirSync(outDir, { recursive: true });

  // Collect all messages across module files into types.pb.ts
  const externalImports = new Map();
  const typeBodyLines = [];
  for (const f of modFiles) {
    emitMessageTypes(f.messageType, pkg, typeIndex, externalImports, "", typeBodyLines);
  }

  const typesHeader = [
    `/* eslint-disable */`,
    `// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js. DO NOT EDIT.`,
    ``,
  ];
  for (const [alias, importPath] of [...externalImports.entries()].sort()) {
    typesHeader.push(`import * as ${alias} from "${importPath}";`);
  }
  if (externalImports.size > 0) typesHeader.push(``);

  fs.writeFileSync(
    path.join(outDir, "types.pb.ts"),
    typesHeader.concat(typeBodyLines).join("\n"),
  );

  // Build query.pb.ts from Query service methods
  const queryMethods = [];
  for (const f of modFiles) {
    for (const s of f.service || []) {
      if (s.name !== "Query") continue;
      for (const m of s.method || []) {
        const routeKey = `${pkg}.Query/${m.name}`;
        const route = routes.get(routeKey);
        if (!route) {
          throw new Error(`Missing google.api.http route for ${routeKey}`);
        }
        const reqName = m.inputType.split(".").pop();
        const respName = m.outputType.split(".").pop();
        queryMethods.push({ name: m.name, reqName, respName, route });
      }
    }
  }

  const queryLines = [
    `/* eslint-disable */`,
    `// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js. DO NOT EDIT.`,
    ``,
    `import * as fm from "../../fetch.pb";`,
    `import * as Types from "./types.pb";`,
    `export * from "./types.pb";`,
    ``,
    `export class Query {`,
  ];

  for (const qm of queryMethods) {
    const pathParams = [];
    const templatePath = qm.route.path.replace(/\{([^}]+)\}/g, (_, paramName) => {
      pathParams.push(paramName);
      return `\${encodeURIComponent(String((req as Record<string, unknown>)["${paramName}"] ?? ""))}`;
    });
    const pathParamsLit = JSON.stringify(pathParams);
    queryLines.push(
      `  static ${qm.name}(req: Types.${qm.reqName}, initReq?: fm.InitReq): Promise<Types.${qm.respName}> {`,
      `    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, ${pathParamsLit});`,
      `    const path = qs ? \`${templatePath}?\${qs}\` : \`${templatePath}\`;`,
      `    return fm.fetchReq<Types.${qm.reqName}, Types.${qm.respName}>(path, { ...initReq, method: "${qm.route.method}" });`,
      `  }`,
    );
  }
  queryLines.push(`}`, ``);

  fs.writeFileSync(path.join(outDir, "query.pb.ts"), queryLines.join("\n"));
  return queryMethods;
}

function generateQueryWrapper(mod, queryMethods) {
  const className = `${ucFirst(mod)}Querier`;
  const lines = [
    `// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js.`,
    `import {`,
    `  Query,`,
  ];
  const typeNames = new Set();
  for (const qm of queryMethods) {
    typeNames.add(qm.reqName);
    typeNames.add(qm.respName);
  }
  for (const tn of [...typeNames].sort()) {
    lines.push(`  ${tn},`);
  }
  lines.push(
    `} from "../grpc_gateway/secret/${mod}/query.pb";`,
    ``,
    `export {`,
  );
  for (const tn of [...typeNames].sort()) {
    const exportedName =
      tn === "QueryParamsRequest" || tn === "QueryParamsResponse"
        ? `${ucFirst(mod)}${tn}`
        : tn;
    if (exportedName !== tn) {
      lines.push(`  ${tn} as ${exportedName},`);
    } else {
      lines.push(`  ${tn},`);
    }
  }
  lines.push(
    `} from "../grpc_gateway/secret/${mod}/query.pb";`,
    ``,
    `/** Typed REST/gRPC-Gateway querier for the Secret Network v2.0 \`x/${mod}\` module. */`,
    `export class ${className} {`,
    `  constructor(private url: string) {}`,
    ``,
  );

  for (const qm of queryMethods) {
    const methodName = lcFirst(qm.name);
    lines.push(
      `  ${methodName}(`,
      `    req: ${qm.reqName} = {},`,
      `    headers?: HeadersInit,`,
      `  ): Promise<${qm.respName}> {`,
      `    return Query.${qm.name}(req, {`,
      `      headers,`,
      `      pathPrefix: this.url,`,
      `    });`,
      `  }`,
      ``,
    );
  }

  lines.push(`}`, ``);
  fs.writeFileSync(path.join(ROOT_DIR, "src", "query", `${mod}.ts`), lines.join("\n"));
}

function generateTxWrapper(mod, fds) {
  const pkg = `secret.${mod}`;
  const modFiles = fds.file.filter((f) => f.package === pkg);
  const msgRpcs = [];
  for (const f of modFiles) {
    for (const s of f.service || []) {
      if (s.name !== "Msg") continue;
      const protoBasename = path.basename(f.name, ".proto");
      for (const m of s.method || []) {
        const msgName = m.inputType.split(".").pop();
        const respName = m.outputType.split(".").pop();
        const fullKey = `${pkg}.${msgName}`;
        const className = TOP_LEVEL_TX_CLASS_ALIASES[fullKey] || msgName;
        msgRpcs.push({
          rpcName: m.name,
          methodName: lcFirst(m.name),
          msgName,
          className,
          paramsName: `${className}Params`,
          respName,
          typeUrl: `/${fullKey}`,
          aminoType: fullKey,
          protoImport: `../protobuf/secret/${mod}/${protoBasename}`,
        });
      }
    }
  }

  // Group imports by proto file
  const importsByFile = new Map();
  for (const rpc of msgRpcs) {
    if (!importsByFile.has(rpc.protoImport)) importsByFile.set(rpc.protoImport, []);
    importsByFile.get(rpc.protoImport).push(rpc);
  }

  const lines = [
    `// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js.`,
    `import { AminoMsg, Msg, ProtoMsg } from "./types";`,
  ];

  for (const [impPath, rpcs] of importsByFile.entries()) {
    lines.push(`import {`);
    for (const rpc of rpcs) {
      lines.push(`  ${rpc.msgName} as ${rpc.paramsName},`);
    }
    lines.push(`} from "${impPath}";`);
  }

  lines.push(``);
  for (const [impPath, rpcs] of importsByFile.entries()) {
    lines.push(`export {`);
    for (const rpc of rpcs) {
      lines.push(`  ${rpc.msgName} as ${rpc.paramsName},`);
      if (rpc.respName !== "MsgUpdateParamsResponse") {
        lines.push(`  ${rpc.respName},`);
      } else {
        lines.push(`  ${rpc.respName} as ${ucFirst(mod)}${rpc.respName},`);
      }
    }
    lines.push(`} from "${impPath}";`);
  }
  lines.push(``);

  for (const rpc of msgRpcs) {
    lines.push(
      `/** Secret Network v2.0 \`${rpc.typeUrl}\` transaction message. */`,
      `export class ${rpc.className} implements Msg {`,
      `  constructor(public params: ${rpc.paramsName}) {}`,
      ``,
      `  async toProto(): Promise<ProtoMsg> {`,
      `    return {`,
      `      type_url: "${rpc.typeUrl}",`,
      `      value: this.params,`,
      `      encode: () => ${rpc.paramsName}.encode(${rpc.paramsName}.fromPartial(this.params)).finish(),`,
      `    };`,
      `  }`,
      ``,
      `  async toAmino(): Promise<AminoMsg> {`,
      `    return {`,
      `      type: "${rpc.aminoType}",`,
      `      value: ${rpc.paramsName}.toJSON(${rpc.paramsName}.fromPartial(this.params)),`,
      `    };`,
      `  }`,
      `}`,
      ``,
    );
  }

  fs.writeFileSync(path.join(ROOT_DIR, "src", "tx", `${mod}.ts`), lines.join("\n"));
  return msgRpcs;
}

function generateV2RegistryAndBarrel(allModTx) {
  // 1. src/tx/v2_registry.ts: MsgRegistry entries + typed client helper
  const regLines = [
    `// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js.`,
    `import { Msg } from "./types";`,
  ];

  for (const [mod, rpcs] of Object.entries(allModTx)) {
    const byFile = new Map();
    for (const rpc of rpcs) {
      if (!byFile.has(rpc.protoImport)) byFile.set(rpc.protoImport, []);
      byFile.get(rpc.protoImport).push(rpc);
    }
    for (const [impPath, list] of byFile.entries()) {
      regLines.push(`import {`);
      for (const rpc of list) {
        const pbAlias = `Pb_${ucFirst(mod)}_${rpc.msgName}`;
        regLines.push(`  ${rpc.msgName} as ${pbAlias},`);
      }
      regLines.push(`} from "${impPath}";`);
    }
    regLines.push(`import {`);
    for (const rpc of rpcs) {
      regLines.push(`  ${rpc.className},`);
      regLines.push(`  ${rpc.paramsName},`);
    }
    regLines.push(`} from "./${mod}";`);
  }

  regLines.push(
    ``,
    `export type V2MsgDecoder = { decode(input: Uint8Array): unknown };`,
    ``,
    `/** All Secret Network v2.0 Msg decoders keyed by protobuf type URL. */`,
    `export const V2MsgRegistryEntries: ReadonlyArray<[string, V2MsgDecoder]> = [`,
  );
  for (const [mod, rpcs] of Object.entries(allModTx)) {
    for (const rpc of rpcs) {
      const pbAlias = `Pb_${ucFirst(mod)}_${rpc.msgName}`;
      regLines.push(`  ["${rpc.typeUrl}", ${pbAlias}],`);
    }
  }
  regLines.push(`];`, ``);

  // Typed V2TxClient interface parameterized by SingleMsgTx
  regLines.push(`export type V2TxClient<TSingleMsg extends (params: any) => any> = {`);
  for (const [mod, rpcs] of Object.entries(allModTx)) {
    regLines.push(`  ${mod}: {`);
    for (const rpc of rpcs) {
      regLines.push(`    ${rpc.methodName}: TSingleMsg extends never ? never : ReturnType<typeof makeMarker<${rpc.paramsName}>>;`);
    }
    regLines.push(`  };`);
  }
  regLines.push(`};`);

  // Cleaner approach without TS 4.7 instantiation expressions (TS 4.5 compatible!):
  // Export V2TxModules<TxFn> where TxFn<T> is modeled via explicit interface!
  const cleanRegLines = regLines.slice(0, regLines.findIndex((l) => l.startsWith("export type V2TxClient")));
  cleanRegLines.push(
    `export interface V2SingleMsgTx<TParams, TOptions, TResp, TSimResp> {`,
    `  (params: TParams, options?: TOptions): Promise<TResp>;`,
    `  simulate: (params: TParams, options?: TOptions) => Promise<TSimResp>;`,
    `}`,
    ``,
    `export type V2TxModules<TOptions, TResp, TSimResp> = {`,
  );
  for (const [mod, rpcs] of Object.entries(allModTx)) {
    cleanRegLines.push(`  ${mod}: {`);
    for (const rpc of rpcs) {
      cleanRegLines.push(
        `    ${rpc.methodName}: V2SingleMsgTx<${rpc.paramsName}, TOptions, TResp, TSimResp>;`,
      );
    }
    cleanRegLines.push(`  };`);
  }
  cleanRegLines.push(
    `};`,
    ``,
    `export function createV2TxModules<TOptions, TResp, TSimResp>(`,
    `  doMsg: <TParams>(`,
    `    msgClass: new (params: TParams) => Msg,`,
    `  ) => V2SingleMsgTx<TParams, TOptions, TResp, TSimResp>,`,
    `): V2TxModules<TOptions, TResp, TSimResp> {`,
    `  return {`,
  );
  for (const [mod, rpcs] of Object.entries(allModTx)) {
    cleanRegLines.push(`    ${mod}: {`);
    for (const rpc of rpcs) {
      cleanRegLines.push(`      ${rpc.methodName}: doMsg(${rpc.className}),`);
    }
    cleanRegLines.push(`    },`);
  }
  cleanRegLines.push(`  };`, `}`, ``);

  fs.writeFileSync(path.join(ROOT_DIR, "src", "tx", "v2_registry.ts"), cleanRegLines.join("\n"));

  // 2. src/v2.ts: tree-shakable Secret Network v2.0 subpath entrypoint
  const v2Lines = [
    `// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js.`,
    `/**`,
    ` * Tree-shakable entrypoint for Secret Network v2.0 modules:`,
    ` * ${V2_MODULES.map((m) => `\`x/${m}\``).join(", ")}, and ML-DSA-65 keys.`,
    ` */`,
    ``,
    ...V2_MODULES.map((m) => `export * from "./query/${m}";`),
    ``,
    ...V2_MODULES.map((m) => `export * from "./tx/${m}";`),
    `export { V2MsgRegistryEntries, createV2TxModules } from "./tx/v2_registry";`,
    `export type { V2MsgDecoder, V2SingleMsgTx, V2TxModules } from "./tx/v2_registry";`,
    `export { PubKey as Mldsa65PubKey } from "./protobuf/cosmos/crypto/mldsa65/keys";`,
    ``,
  ];
  fs.writeFileSync(path.join(ROOT_DIR, "src", "v2.ts"), v2Lines.join("\n"));
}

function main() {
  const raw = fs.readFileSync(DESCRIPTOR_PATH);
  const fds = descriptor.FileDescriptorSet.decode(raw);
  const routes = extractHttpRoutes(raw);
  const typeIndex = buildTypeIndex(fds);

  const summary = {};
  const allModTx = {};
  for (const mod of V2_MODULES) {
    const qMethods = generateGrpcGatewayForModule(mod, fds, routes, typeIndex);
    generateQueryWrapper(mod, qMethods);
    const txRpcs = generateTxWrapper(mod, fds);
    allModTx[mod] = txRpcs;
    summary[mod] = { queries: qMethods.length, msgs: txRpcs.length };
  }
  generateV2RegistryAndBarrel(allModTx);

  console.log("Generated v2.0 SDK modules from proto/secret-v2.0.pb:", JSON.stringify(summary));
}

main();
