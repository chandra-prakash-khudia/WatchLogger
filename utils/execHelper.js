import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

export async function runCommand(command) {
  try {
    const { stdout, stderr } = await execAsync(command);
    if (stderr) console.error("Error:", stderr);
    return stdout;
  } catch (err) {
    throw new Error(`Command failed: ${command}, ${err.message}`);
  }
}
