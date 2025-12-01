/*
runs once after the entire suite for cleanup
*/
export default async () => {
  console.log("[TEARDOWN] Global cleanup started...");

  // example: release resources, close connections, delete temp files
  console.log("[TEARDOWN] All test resources cleaned up.");

  console.log("[TEARDOWN] Completed.");
};
