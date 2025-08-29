#!/bin/bash

# Proto file generation script
# This script generates TypeScript definitions from proto files

PROTO_DIR="src/grpc/proto"
OUTPUT_DIR="src/grpc/generated"

# Create output directory if it doesn't exist
mkdir -p $OUTPUT_DIR

echo "Generating TypeScript definitions from proto files..."

# Generate JavaScript and TypeScript definitions
npx grpc_tools_node_protoc \
    --js_out=import_style=commonjs,binary:$OUTPUT_DIR \
    --grpc_out=grpc_js:$OUTPUT_DIR \
    --plugin=protoc-gen-grpc=`which grpc_tools_node_protoc_plugin` \
    --proto_path=$PROTO_DIR \
    $PROTO_DIR/*.proto

# Generate TypeScript type definitions
npx grpc_tools_node_protoc \
    --plugin=protoc-gen-ts=`which protoc-gen-ts` \
    --ts_out=grpc_js:$OUTPUT_DIR \
    --proto_path=$PROTO_DIR \
    $PROTO_DIR/*.proto

echo "Proto generation completed!"
echo "Generated files in: $OUTPUT_DIR"