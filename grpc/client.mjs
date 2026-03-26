import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";

const packageDef = protoLoader.loadSync("./grpc.proto");
const grpcObject = grpc.loadPackageDefinition(packageDef);
const mathPackage = grpcObject.math;

const client = new mathPackage.MathService(
  "localhost:50051",
  grpc.credentials.createInsecure(),
);

client.Add({ a: 5, b: 3 }, (err, response) => {
  if (err) {
    console.error(err);
    return;
  }

  console.log("Result:", response.result);
});
