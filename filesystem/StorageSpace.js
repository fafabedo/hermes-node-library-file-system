/**
 * StorageSpace - Represents a storage space on a file system
 * Maps a logical space key to a physical path on a storage instance
 */
class StorageSpace {
  constructor(spaceData, instanceData = null) {
    this.id = spaceData.id;
    this.spaceKey = spaceData.space_key;
    this.path = spaceData.path;
    this.instanceId = spaceData.fm_instance_id;
    this.sizeBytes = spaceData.size_bytes;
    this.size = spaceData.size;
    this.files = spaceData.files;
    this.description = spaceData.description;
    this.createdAt = spaceData.created_at;
    this.updatedAt = spaceData.updated_at;
    this.scannedAt = spaceData.scanned_at;
    this.instance = instanceData;
  }

  /**
   * Create a URI for a relative path within this space
   * @param {string} relativePath - The relative path
   * @returns {string} The formatted URI
   */
  createUri(relativePath) {
    // Normalize the relative path
    let normalized = relativePath.split('\\').join('/');
    if (normalized.startsWith('/')) {
      normalized = normalized.substring(1);
    }
    
    return `${this.spaceKey}://${normalized}`;
  }

  /**
   * Get the absolute path for a relative path
   * @param {string} relativePath - The relative path
   * @returns {string} The absolute file system path
   */
  getAbsolutePath(relativePath) {
    const path = require('path');
    return path.join(this.path, relativePath);
  }

  /**
   * Check if this space is accessible
   * @returns {boolean} True if instance data is available
   */
  isAccessible() {
    return !!this.instance;
  }

  /**
   * Get instance information
   * @returns {Object|null} Instance data or null if not available
   */
  getInstance() {
    return this.instance;
  }

  /**
   * Get storage statistics
   * @returns {Object} Storage information
   */
  getStorageInfo() {
    return {
      sizeBytes: this.sizeBytes,
      sizeFormatted: this.size,
      fileCount: this.files,
      scannedAt: this.scannedAt,
    };
  }

  /**
   * Check if space needs scanning
   * @param {number} maxAgeHours - Maximum age in hours before space needs rescanning (default: 24)
   * @returns {boolean} True if space needs scanning
   */
  needsScanning(maxAgeHours = 24) {
    if (!this.scannedAt) {
      return true;
    }

    const scannedTime = new Date(this.scannedAt).getTime();
    const maxAgeMs = maxAgeHours * 60 * 60 * 1000;
    const currentTime = new Date().getTime();

    return (currentTime - scannedTime) > maxAgeMs;
  }

  /**
   * Convert to plain object
   * @returns {Object} Plain object representation
   */
  toObject() {
    return {
      id: this.id,
      spaceKey: this.spaceKey,
      path: this.path,
      instanceId: this.instanceId,
      sizeBytes: this.sizeBytes,
      size: this.size,
      files: this.files,
      description: this.description,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
      scannedAt: this.scannedAt,
      instance: this.instance?.toObject?.() || this.instance,
    };
  }
}

module.exports = StorageSpace;
