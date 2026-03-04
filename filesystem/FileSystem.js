const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const FileSystemDatabase = require('../database/FileSystemDatabase');

/**
 * FileSystem - Main class for parsing and resolving file system URIs
 * 
 * Handles parsing of storage URIs in the format:
 * <space_key>://<relative_path>
 * 
 * Automatically connects to Supabase using service role credentials from environment.
 * 
 * Example: athens01://temp/video.mp4
 * Resolves to: /mnt/athens-hd-02/Misc/Studios/temp/video.mp4
 * 
 * Environment variables required:
 * - SUPABASE_URL: Supabase project URL
 * - SUPABASE_SERVICE_ROLE_KEY: Service role API key
 */
class FileSystem {
  constructor(fileSystemDatabase = null) {
    // If no database provided, create one from env credentials
    if (!fileSystemDatabase) {
      const supabaseUrl = process.env.SUPABASE_URL;
      const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

      if (!supabaseUrl || !serviceRoleKey) {
        throw new Error(
          'FileSystem requires either a FileSystemDatabase instance or environment variables: ' +
          'SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY'
        );
      }

      const supabase = createClient(supabaseUrl, serviceRoleKey);
      fileSystemDatabase = new FileSystemDatabase(supabase);
    }

    this.db = fileSystemDatabase;
    this.uriPattern = /^([a-zA-Z0-9_-]+):\/\/(.*)$/;
  }

  /**
   * Parse a URI string into components
   * @param {string} uri - The URI to parse (e.g., 'athens01://temp/video.mp4')
   * @returns {Object} Object with spaceKey and relativePath
   * @throws {Error} If URI format is invalid
   */
  parseUri(uri) {
    const match = uri.match(this.uriPattern);
    
    if (!match) {
      throw new Error(`Invalid URI format: '${uri}'. Expected format: <space_key>://<relative_path>`);
    }

    return {
      spaceKey: match[1],
      relativePath: match[2],
    };
  }

  /**
   * Resolve a URI to an absolute file system path
   * @param {string} uri - The URI to resolve (e.g., 'athens01://temp/video.mp4')
   * @returns {Promise<string>} The absolute file system path
   * @throws {Error} If space key is not found or URI is invalid
   */
  async resolvePath(uri) {
    const { spaceKey, relativePath } = this.parseUri(uri);
    
    const spaceInfo = await this.db.resolveSpaceByKey(spaceKey);
    
    // Combine base path with relative path
    const absolutePath = path.join(spaceInfo.basePath, relativePath);
    
    return absolutePath;
  }

  /**
   * Resolve a URI with full context information
   * @param {string} uri - The URI to resolve
   * @returns {Promise<Object>} Object containing path, space, instance, and other details
   */
  async resolvePathWithContext(uri) {
    const { spaceKey, relativePath } = this.parseUri(uri);
    
    const spaceInfo = await this.db.resolveSpaceByKey(spaceKey);
    
    const absolutePath = path.join(spaceInfo.basePath, relativePath);
    
    return {
      uri,
      spaceKey,
      relativePath,
      absolutePath,
      basePath: spaceInfo.basePath,
      spaceId: spaceInfo.space.id,
      instanceId: spaceInfo.instanceId,
      instanceName: spaceInfo.instanceName,
      publicIp: spaceInfo.publicIp,
      privateIp: spaceInfo.privateIp,
      space: spaceInfo.space,
      instance: spaceInfo.instance,
    };
  }

  /**
   * Create a URI from space key and relative path
   * @param {string} spaceKey - The space key
   * @param {string} relativePath - The relative path
   * @returns {string} The formatted URI
   */
  createUri(spaceKey, relativePath) {
    // Normalize the relative path
    let normalized = relativePath.split(path.sep).join('/');
    if (normalized.startsWith('/')) {
      normalized = normalized.substring(1);
    }
    
    return `${spaceKey}://${normalized}`;
  }

  /**
   * Convert an absolute path back to a URI (if possible)
   * @param {string} absolutePath - The absolute file system path
   * @returns {Promise<string|null>} The URI or null if path doesn't match any space
   */
  async pathToUri(absolutePath) {
    const spacesWithInstances = await this.db.getAllSpacesWithInstances();
    
    // Normalize the input path
    const normalizedPath = path.normalize(absolutePath);
    
    for (const { space } of spacesWithInstances) {
      const normalizedBasePath = path.normalize(space.path);
      
      if (normalizedPath.startsWith(normalizedBasePath)) {
        const relativePath = path.relative(normalizedBasePath, normalizedPath);
        return this.createUri(space.space_key, relativePath);
      }
    }
    
    return null;
  }

  /**
   * Validate that a URI can be resolved
   * @param {string} uri - The URI to validate
   * @returns {Promise<boolean>} True if URI can be resolved, false otherwise
   */
  async validateUri(uri) {
    try {
      const { spaceKey } = this.parseUri(uri);
      await this.db.resolveSpaceByKey(spaceKey);
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Get all available spaces as URIs
   * @returns {Promise<Array>} Array of available space URIs
   */
  async getAvailableSpaces() {
    const spacesWithInstances = await this.db.getAllSpacesWithInstances();
    
    return spacesWithInstances.map(({ space, instance }) => ({
      uri: `${space.space_key}://`,
      spaceKey: space.space_key,
      spaceId: space.id,
      basePath: space.path,
      instanceName: instance?.name || null,
      instanceId: space.fm_instance_id,
      description: space.description,
    }));
  }
}

module.exports = FileSystem;
