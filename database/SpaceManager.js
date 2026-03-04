/**
 * SpaceManager - Handles all database operations for fm_space table
 */
class SpaceManager {
  constructor(supabaseClient) {
    this.client = supabaseClient;
    this.table = 'fm_space';
    this.schema = 'file_manager';
  }

  /**
   * Get a space by ID
   * @param {number} spaceId - The space ID
   * @returns {Promise<Object>} Space record
   */
  async getSpaceById(spaceId) {
    const { data, error } = await this.client
      .from(this.table)
      .select('*')
      .eq('id', spaceId)
      .single();

    if (error) throw new Error(`Failed to fetch space: ${error.message}`);
    return data;
  }

  /**
   * Get a space by space_key
   * @param {string} spaceKey - The space key (e.g., 'athens01')
   * @returns {Promise<Object>} Space record
   */
  async getSpaceByKey(spaceKey) {
    const { data, error } = await this.client
      .from(this.table)
      .select('*')
      .eq('space_key', spaceKey)
      .single();

    if (error) throw new Error(`Failed to fetch space by key: ${error.message}`);
    return data;
  }

  /**
   * Get all spaces for an instance
   * @param {number} instanceId - The instance ID
   * @returns {Promise<Array>} Array of space records
   */
  async getSpacesByInstance(instanceId) {
    const { data, error } = await this.client
      .from(this.table)
      .select('*')
      .eq('fm_instance_id', instanceId);

    if (error) throw new Error(`Failed to fetch spaces: ${error.message}`);
    return data || [];
  }

  /**
   * Create a new space
   * @param {Object} spaceData - Space data object
   * @returns {Promise<Object>} Created space record
   */
  async createSpace(spaceData) {
    const { data, error } = await this.client
      .from(this.table)
      .insert([spaceData])
      .select()
      .single();

    if (error) throw new Error(`Failed to create space: ${error.message}`);
    return data;
  }

  /**
   * Update a space
   * @param {number} spaceId - The space ID
   * @param {Object} updates - Updates object
   * @returns {Promise<Object>} Updated space record
   */
  async updateSpace(spaceId, updates) {
    const { data, error } = await this.client
      .from(this.table)
      .update(updates)
      .eq('id', spaceId)
      .select()
      .single();

    if (error) throw new Error(`Failed to update space: ${error.message}`);
    return data;
  }

  /**
   * Delete a space
   * @param {number} spaceId - The space ID
   * @returns {Promise<void>}
   */
  async deleteSpace(spaceId) {
    const { error } = await this.client
      .from(this.table)
      .delete()
      .eq('id', spaceId);

    if (error) throw new Error(`Failed to delete space: ${error.message}`);
  }
}

module.exports = SpaceManager;
