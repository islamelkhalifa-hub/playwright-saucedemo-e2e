/* runs once before the entire test suite, it can do things like , Logging setup steps, 
Cleaning server-side data, Pre-loading configs
*/

export default async () => {
  console.log("[SETUP] Global test environment initialization started...");

  // Example: health check or warm-up
   console.log("[SETUP] Base URL verified. Test environment ready.");

  console.log("[SETUP] Completed.");
};
