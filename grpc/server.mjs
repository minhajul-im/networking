import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";

const packageDef = protoLoader.loadSync("./grpc.proto");
const grpcObject = grpc.loadPackageDefinition(packageDef);
const mathPackage = grpcObject.math;

function add(call, callback) {
  const { a, b } = call.request;
  const result = a + b;

  console.log(`Received: ${a} + ${b}`);

  callback(null, { result });
}

const server = new grpc.Server();

server.addService(mathPackage.MathService.service, {
  Add: add,
});

server.bindAsync(
  "0.0.0.0:50051",
  grpc.ServerCredentials.createInsecure(),
  () => {
    console.log("gRPC server running on port 50051");
  },
);
