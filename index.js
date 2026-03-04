/**
 * Hermes Node Library - File System
 * Main export file for the filesystem library
 */

// Database managers
const SpaceManager = require('./database/SpaceManager');
const InstanceManager = require('./database/InstanceManager');
const FileSystemDatabase = require('./database/FileSystemDatabase');

// File system utilities
const FileSystem = require('./filesystem/FileSystem');
const StorageInstance = require('./filesystem/StorageInstance');
const StorageSpace = require('./filesystem/StorageSpace');

module.exports = {
  // Database classes
  SpaceManager,
  InstanceManager,
  FileSystemDatabase,
  
  // FileSystem classes
  FileSystem,
  StorageInstance,
  StorageSpace,

  /**
   * Factory function to create a FileSystem instance
   * Automatically initializes with Supabase credentials from environment variables.
   * 
   * Environment variables required:
   * - SUPABASE_URL: Your Supabase project URL
   * - SUPABASE_SERVICE_ROLE_KEY: Service role API key
   * 
   * @param {Object} fileSystemDatabase - (Optional) Pre-configured FileSystemDatabase instance
   * @returns {FileSystem} Configured FileSystem instance
   * @throws {Error} If required environment variables are not set (when no database provided)
   * 
   * @example
   * // Simplest usage - uses .env credentials
   * const fileSystem = require('hermes-node-library-file-system').createFileSystem();
   * const path = await fileSystem.resolvePath('athens01://temp/video.mp4');
   */
  createFileSystem(fileSystemDatabase = null) {
    return new FileSystem(fileSystemDatabase);
  },

  /**
   * Factory function to create a FileSystemDatabase instance
   * Automatically initializes with Supabase credentials from environment variables.
   * 
   * Environment variables required:
   * - SUPABASE_URL: Your Supabase project URL
   * - SUPABASE_SERVICE_ROLE_KEY: Service role API key
   * 
   * @param {Object} supabaseClient - (Optional) Pre-configured Supabase client
   * @returns {FileSystemDatabase} Configured FileSystemDatabase instance
   * 
   * @example
   * const db = require('hermes-node-library-file-system').createDatabase();
   * const spaces = await db.getAllSpacesWithInstances();
   */
  createDatabase(supabaseClient = null) {
    if (!supabaseClient) {
      const { createClient } = require('@supabase/supabase-js');
      const supabaseUrl = process.env.SUPABASE_URL;
      const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

      if (!supabaseUrl || !serviceRoleKey) {
        throw new Error(
          'FileSystemDatabase requires environment variables: SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY'
        );
      }

      supabaseClient = createClient(supabaseUrl, serviceRoleKey);
    }

    return new FileSystemDatabase(supabaseClient);
  },
};
