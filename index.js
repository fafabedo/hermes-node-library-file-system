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
   * @param {Object} supabaseClient - Initialized Supabase client
   * @returns {FileSystem} Configured FileSystem instance
   */
  createFileSystem(supabaseClient) {
    const db = new FileSystemDatabase(supabaseClient);
    return new FileSystem(db);
  },

  /**
   * Factory function to create a FileSystemDatabase instance
   * @param {Object} supabaseClient - Initialized Supabase client
   * @returns {FileSystemDatabase} Configured FileSystemDatabase instance
   */
  createDatabase(supabaseClient) {
    return new FileSystemDatabase(supabaseClient);
  },
};
