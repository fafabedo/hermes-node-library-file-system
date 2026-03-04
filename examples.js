/**
 * Example usage of the FileSystem library
 * 
 * The library automatically connects to Supabase using environment variables:
 * - SUPABASE_URL
 * - SUPABASE_SERVICE_ROLE_KEY
 */

const { createFileSystem, createDatabase } = require('hermes-node-library-file-system');

// Example 1: Basic initialization and path resolution
async function exampleBasicUsage() {
  try {
    // Create FileSystem instance - automatically connects to Supabase from .env
    const fileSystem = createFileSystem();

    // Resolve a URI to absolute path
    const absolutePath = await fileSystem.resolvePath('athens01://temp/video.mp4');
    console.log('Resolved path:', absolutePath);
    // Output: /mnt/athens-hd-02/Misc/Studios/temp/video.mp4

    // Get full context
    const context = await fileSystem.resolvePathWithContext('athens01://temp/video.mp4');
    console.log('Context:', context);
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// Example 2: Convert absolute path to URI
async function examplePathToUri() {
  try {
    const fileSystem = createFileSystem();

    const uri = await fileSystem.pathToUri('/mnt/athens-hd-02/Misc/Studios/temp/video.mp4');
    console.log('URI:', uri);
    // Output: athens01://temp/video.mp4
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// Example 3: Get available spaces
async function exampleGetSpaces() {
  try {
    const fileSystem = createFileSystem();

    const spaces = await fileSystem.getAvailableSpaces();
    console.log('Available spaces:');
    spaces.forEach(space => {
      console.log(`  ${space.uri} -> ${space.basePath}`);
      console.log(`    Instance: ${space.instanceName}`);
    });
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// Example 4: Validate URI
async function exampleValidateUri() {
  try {
    const fileSystem = createFileSystem();

    const isValid = await fileSystem.validateUri('athens01://temp/video.mp4');
    console.log('URI is valid:', isValid);

    const invalidUri = await fileSystem.validateUri('invalid01://temp/video.mp4');
    console.log('Invalid URI check:', invalidUri);
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// Example 5: Database operations
async function exampleDatabaseOperations() {
  try {
    // Create database instance - automatically connects to Supabase from .env
    const db = createDatabase();

    // Get all spaces grouped by instance
    const grouped = await db.getSpacesByInstanceGroup();
    console.log('Spaces grouped by instance:');
    Object.entries(grouped).forEach(([instanceId, { instance, spaces }]) => {
      console.log(`  Instance ${instanceId} (${instance?.name}): ${spaces.length} spaces`);
    });

    // Get all spaces with instance info
    const all = await db.getAllSpacesWithInstances();
    console.log(`Total spaces: ${all.length}`);
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// Example 6: Real-world usage - processing a file
async function exampleRealWorldUsage() {
  try {
    const fileSystem = createFileSystem();

    const videoUri = 'athens01://Studios/output/final_video.mp4';
    
    // Get full context with server info
    const context = await fileSystem.resolvePathWithContext(videoUri);
    
    console.log('File Information:');
    console.log(`  URI: ${context.uri}`);
    console.log(`  Absolute Path: ${context.absolutePath}`);
    console.log(`  Server: ${context.instanceName}`);
    console.log(`  Server IP: ${context.privateIp}`);
    console.log(`  Space: ${context.spaceKey}`);
    
    // Now you can:
    // 1. Access the file at context.absolutePath
    // 2. SSH to context.privateIp or context.publicIp
    // 3. Get database info from context.space and context.instance
  } catch (error) {
    console.error('Error:', error.message);
  }
}

module.exports = {
  exampleBasicUsage,
  examplePathToUri,
  exampleGetSpaces,
  exampleValidateUri,
  exampleDatabaseOperations,
  exampleRealWorldUsage,
};
