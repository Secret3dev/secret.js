#!/usr/bin/env bash
set -euo pipefail

# Deterministic Secret Network v2.0 TypeScript SDK generator.
# Reads the canonical FileDescriptorSet at proto/secret-v2.0.pb (verified
# against proto/secret-v2.0.pb.sha256) and emits:
#   1. ts-proto protobuf types under src/protobuf/{secret/{checkpoint,host,legacyunwrap,pccs,program,vault},cosmos/crypto/mldsa65}
#   2. gRPC-Gateway REST clients under src/grpc_gateway/secret/{checkpoint,host,legacyunwrap,pccs,program,vault}
#   3. Typed Querier wrappers under src/query/{checkpoint,host,legacyunwrap,pccs,program,vault}.ts
#   4. Typed Msg wrappers under src/tx/{checkpoint,host,legacyunwrap,pccs,program,vault}.ts

SCRIPT_DIR="$(cd -- "$(dirname "$0")" >/dev/null 2>&1 && pwd -P)"
ROOT_DIR="$(cd -- "${SCRIPT_DIR}/.." >/dev/null 2>&1 && pwd -P)"
DESCRIPTOR="${ROOT_DIR}/proto/secret-v2.0.pb"
SHA_FILE="${ROOT_DIR}/proto/secret-v2.0.pb.sha256"

if [ ! -f "${DESCRIPTOR}" ] || [ ! -f "${SHA_FILE}" ]; then
  echo "error: missing proto/secret-v2.0.pb or proto/secret-v2.0.pb.sha256" >&2
  exit 1
fi

(
  cd "${ROOT_DIR}/proto"
  if command -v sha256sum >/dev/null 2>&1; then
    sha256sum -c secret-v2.0.pb.sha256
  else
    shasum -a 256 -c secret-v2.0.pb.sha256
  fi
)

PLUGIN_PATH_TS_PROTO="${ROOT_DIR}/node_modules/.bin/protoc-gen-ts_proto"
if [ ! -x "${PLUGIN_PATH_TS_PROTO}" ]; then
  echo "error: protoc-gen-ts_proto not found; run npm install first" >&2
  exit 1
fi

TS_PROTO_OPTS="esModuleInterop=true,forceLong=string,useOptionals=messages,useDate=false,snakeToCamel=false,useExactTypes=false"

STAGING="$(mktemp -d)"
trap 'rm -rf "${STAGING}"' EXIT

protoc \
  --plugin="protoc-gen-ts_proto=${PLUGIN_PATH_TS_PROTO}" \
  --ts_proto_out="${STAGING}" \
  --ts_proto_opt="${TS_PROTO_OPTS}" \
  --descriptor_set_in="${DESCRIPTOR}" \
  cosmos/crypto/mldsa65/keys.proto \
  secret/checkpoint/checkpoint.proto \
  secret/checkpoint/query.proto \
  secret/host/host.proto \
  secret/host/query.proto \
  secret/legacyunwrap/legacyunwrap.proto \
  secret/legacyunwrap/query.proto \
  secret/pccs/pccs.proto \
  secret/pccs/query.proto \
  secret/program/program.proto \
  secret/program/query.proto \
  secret/vault/genesis.proto \
  secret/vault/query.proto \
  secret/vault/vault.proto

TARGET_DIRS=(
  "cosmos/crypto/mldsa65"
  "secret/checkpoint"
  "secret/host"
  "secret/legacyunwrap"
  "secret/pccs"
  "secret/program"
  "secret/vault"
)

for rel in "${TARGET_DIRS[@]}"; do
  rm -rf "${ROOT_DIR}/src/protobuf/${rel}"
  mkdir -p "${ROOT_DIR}/src/protobuf/${rel}"
  cp -R "${STAGING}/${rel}/." "${ROOT_DIR}/src/protobuf/${rel}/"
  find "${ROOT_DIR}/src/protobuf/${rel}" -name '*.ts' -print0 | xargs -0 -n 1 perl -i -pe 's/import _m0 from/import * as _m0 from/g'
done

node "${SCRIPT_DIR}/generate_v2_grpc_gateway.js"
