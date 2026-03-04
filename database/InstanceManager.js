/**
 * InstanceManager - Handles all database operations for fm_instance table
 */
class InstanceManager {
  constructor(supabaseClient) {
    this.client = supabaseClient;
    this.table = 'fm_instance';
    this.schema = 'file_manager';
  }

  /**
   * Get an instance by ID
   * @param {number} instanceId - The instance ID
   * @returns {Promise<Object>} Instance record
   */
  async getInstanceById(instanceId) {
    const { data, error } = await this.client
      .from(this.table)
      .select('*')
      .eq('id', instanceId)
      .single();

    if (error) throw new Error(`Failed to fetch instance: ${error.message}`);
    return data;
  }

  /**
   * Get an instance by name
   * @param {string} name - The instance name (e.g., 'Athens Linux #1')
   * @returns {Promise<Object>} Instance record
   */
  async getInstanceByName(name) {
    const { data, error } = await this.client
      .from(this.table)
      .select('*')
      .eq('name', name)
      .single();

    if (error) throw new Error(`Failed to fetch instance by name: ${error.message}`);
    return data;
  }

  /**
   * Get an instance by internal_key
   * @param {string} internalKey - The internal key
   * @returns {Promise<Object>} Instance record
   */
  async getInstanceByInternalKey(internalKey) {
    const { data, error } = await this.client
      .from(this.table)
      .select('*')
      .eq('internal_key', internalKey)
      .single();

    if (error) throw new Error(`Failed to fetch instance by key: ${error.message}`);
    return data;
  }

  /**
   * Get all instances
   * @returns {Promise<Array>} Array of instance records
   */
  async getAllInstances() {
    const { data, error } = await this.client
      .from(this.table)
      .select('*');

    if (error) throw new Error(`Failed to fetch instances: ${error.message}`);
    return data || [];
  }

  /**
   * Create a new instance
   * @param {Object} instanceData - Instance data object
   * @returns {Promise<Object>} Created instance record
   */
  async createInstance(instanceData) {
    const { data, error } = await this.client
      .from(this.table)
      .insert([instanceData])
      .select()
      .single();

    if (error) throw new Error(`Failed to create instance: ${error.message}`);
    return data;
  }

  /**
   * Update an instance
   * @param {number} instanceId - The instance ID
   * @param {Object} updates - Updates object
   * @returns {Promise<Object>} Updated instance record
   */
  async updateInstance(instanceId, updates) {
    const { data, error } = await this.client
      .from(this.table)
      .update(updates)
      .eq('id', instanceId)
      .select()
      .single();

    if (error) throw new Error(`Failed to update instance: ${error.message}`);
    return data;
  }

  /**
   * Delete an instance
   * @param {number} instanceId - The instance ID
   * @returns {Promise<void>}
   */
  async deleteInstance(instanceId) {
    const { error } = await this.client
      .from(this.table)
      .delete()
      .eq('id', instanceId);

    if (error) throw new Error(`Failed to delete instance: ${error.message}`);
  }
}

module.exports = InstanceManager;
