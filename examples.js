/**
 * Example usage of the FileSystem library
 */

const { createFileSystem, createDatabase } = require('hermes-node-library-file-system');
const { createClient } = require('@supabase/supabase-js');

// Example 1: Basic initialization and path resolution
async function exampleBasicUsage() {
  // Initialize Supabase
  const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY
  );

  // Create FileSystem instance
  const fileSystem = createFileSystem(supabase);

  try {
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
  const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY
  );

  const fileSystem = createFileSystem(supabase);

  try {
    const uri = await fileSystem.pathToUri('/mnt/athens-hd-02/Misc/Studios/temp/video.mp4');
    console.log('URI:', uri);
    // Output: athens01://temp/video.mp4
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// Example 3: Get available spaces
async function exampleGetSpaces() {
  const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY
  );

  const fileSystem = createFileSystem(supabase);

  try {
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
  const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY
  );

  const fileSystem = createFileSystem(supabase);

  try {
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
  const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY
  );

  const db = createDatabase(supabase);

  try {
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

module.exports = {
  exampleBasicUsage,
  examplePathToUri,
  exampleGetSpaces,
  exampleValidateUri,
  exampleDatabaseOperations,
};
