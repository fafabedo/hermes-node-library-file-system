/**
 * StorageInstance - Represents a storage server instance
 * Provides connection details and metadata for a server
 */
class StorageInstance {
  constructor(instanceData) {
    this.id = instanceData.id;
    this.name = instanceData.name;
    this.internalKey = instanceData.internal_key;
    this.publicIp = instanceData.public_ip;
    this.privateIp = instanceData.private_ip;
    this.alias = instanceData.alias;
    this.keyfile = instanceData.keyfile;
    this.user = instanceData.user;
    this.createdAt = instanceData.created_at;
  }

  /**
   * Get the SSH connection string for this instance
   * @param {boolean} usePublicIp - Whether to use public IP (default: false for private)
   * @returns {string} SSH connection string (user@ip)
   */
  getSshConnectionString(usePublicIp = false) {
    const ip = usePublicIp ? this.publicIp : this.privateIp;
    if (!ip || !this.user) {
      throw new Error('SSH connection requires both IP and user to be set');
    }
    return `${this.user}@${ip}`;
  }

  /**
   * Check if this instance is accessible via SSH
   * @returns {boolean} True if all required SSH fields are present
   */
  isSshAccessible() {
    return !!(this.user && (this.publicIp || this.privateIp));
  }

  /**
   * Get the preferred IP address (private if available, otherwise public)
   * @returns {string|null} The IP address or null
   */
  getPreferredIp() {
    return this.privateIp || this.publicIp || null;
  }

  /**
   * Convert to plain object
   * @returns {Object} Plain object representation
   */
  toObject() {
    return {
      id: this.id,
      name: this.name,
      internalKey: this.internalKey,
      publicIp: this.publicIp,
      privateIp: this.privateIp,
      alias: this.alias,
      keyfile: this.keyfile,
      user: this.user,
      createdAt: this.createdAt,
    };
  }
}

module.exports = StorageInstance;
