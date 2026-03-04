const SpaceManager = require('./SpaceManager');
const InstanceManager = require('./InstanceManager');

/**
 * FileSystemDatabase - Main class for managing all database operations
 */
class FileSystemDatabase {
  constructor(supabaseClient) {
    this.client = supabaseClient;
    this.spaceManager = new SpaceManager(supabaseClient);
    this.instanceManager = new InstanceManager(supabaseClient);
  }

  /**
   * Resolve a storage path from database
   * Given a space_key, retrieves the space and instance information
   * @param {string} spaceKey - The space key (e.g., 'athens01')
   * @returns {Promise<Object>} Object containing space, instance, and resolved path info
   */
  async resolveSpaceByKey(spaceKey) {
    const space = await this.spaceManager.getSpaceByKey(spaceKey);
    
    if (!space) {
      throw new Error(`Space with key '${spaceKey}' not found`);
    }

    let instance = null;
    if (space.fm_instance_id) {
      instance = await this.instanceManager.getInstanceById(space.fm_instance_id);
    }

    return {
      space,
      instance,
      spaceKey: space.space_key,
      basePath: space.path,
      instanceId: space.fm_instance_id,
      instanceName: instance?.name || null,
      publicIp: instance?.public_ip || null,
      privateIp: instance?.private_ip || null,
    };
  }

  /**
   * Get all spaces grouped by instance
   * @returns {Promise<Object>} Object with instance IDs as keys and spaces array as values
   */
  async getSpacesByInstanceGroup() {
    const instances = await this.instanceManager.getAllInstances();
    const result = {};

    for (const instance of instances) {
      const spaces = await this.spaceManager.getSpacesByInstance(instance.id);
      result[instance.id] = {
        instance,
        spaces,
      };
    }

    return result;
  }

  /**
   * Get a complete mapping of all spaces with their instances
   * @returns {Promise<Array>} Array of space-instance pairs
   */
  async getAllSpacesWithInstances() {
    const allSpaces = await this.client.from('fm_space').select('*');
    
    if (allSpaces.error) {
      throw new Error(`Failed to fetch spaces: ${allSpaces.error.message}`);
    }

    const result = [];
    for (const space of allSpaces.data || []) {
      let instance = null;
      if (space.fm_instance_id) {
        instance = await this.instanceManager.getInstanceById(space.fm_instance_id);
      }

      result.push({
        space,
        instance,
      });
    }

    return result;
  }
}

module.exports = FileSystemDatabase;
