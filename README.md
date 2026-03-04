# Hermes Node Library - File System

A Node.js library for managing file system storage instances and spaces with URI-based path resolution.

## Features

- **URI-based path resolution**: Parse and resolve storage URIs like `athens01://temp/video.mp4`
- **Database management**: Query and manage storage spaces and instances from Supabase
- **Instance management**: Handle server instance details and SSH connections
- **Space management**: Organize storage spaces and track their metadata

## Installation

```bash
npm install hermes-node-library-file-system
```

## Usage

### Basic Setup (Automatic Supabase Connection)

The library automatically connects to Supabase using environment variables. No need to create a Supabase client manually!

**Required environment variables:**
```bash
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

Then simply:

```javascript
const { createFileSystem } = require('hermes-node-library-file-system');

// Create FileSystem instance - automatically connects to Supabase from .env
const fileSystem = createFileSystem();
```

### Resolving URIs to Absolute Paths

```javascript
// Simple path resolution
const absolutePath = await fileSystem.resolvePath('athens01://temp/video.mp4');
// Returns: /mnt/athens-hd-02/Misc/Studios/temp/video.mp4

// Get full context information (with server details)
const context = await fileSystem.resolvePathWithContext('athens01://temp/video.mp4');
// Returns: {
//   uri: 'athens01://temp/video.mp4',
//   spaceKey: 'athens01',
//   relativePath: 'temp/video.mp4',
//   absolutePath: '/mnt/athens-hd-02/Misc/Studios/temp/video.mp4',
//   basePath: '/mnt/athens-hd-02/Misc/Studios',
//   spaceId: 1,
//   instanceId: 2,
//   instanceName: 'Athens Linux #1',
//   publicIp: '192.168.1.100',
//   privateIp: '10.0.0.5',
//   space: {...},
//   instance: {...}
// }
```

### Converting Paths to URIs

```javascript
// Convert absolute path back to URI
const uri = await fileSystem.pathToUri('/mnt/athens-hd-02/Misc/Studios/temp/video.mp4');
// Returns: 'athens01://temp/video.mp4'
```

### Validating URIs

```javascript
// Check if a URI can be resolved
const isValid = await fileSystem.validateUri('athens01://temp/video.mp4');
// Returns: true or false
```

### Getting Available Spaces

```javascript
// List all available storage spaces
const spaces = await fileSystem.getAvailableSpaces();
// Returns: [
//   {
//     uri: 'athens01://',
//     spaceKey: 'athens01',
//     spaceId: 1,
//     basePath: '/mnt/athens-hd-02/Misc/Studios',
//     instanceName: 'Athens Linux #1',
//     instanceId: 2,
//     description: 'Main video storage'
//   },
//   ...
// ]
```

## Database Architecture

### fm_instance Table

Stores information about storage server instances:

```sql
- id: bigint (primary key)
- name: text (e.g., 'Athens Linux #1')
- internal_key: text
- public_ip: text
- private_ip: text
- alias: text
- keyfile: text
- user: text (SSH user)
- created_at: timestamp
```

### fm_space Table

Stores information about storage spaces:

```sql
- id: bigint (primary key)
- fm_instance_id: bigint (foreign key)
- space_key: text (e.g., 'athens01')
- path: text (e.g., '/mnt/athens-hd-02/Misc/Studios')
- created_at: timestamp
- updated_at: timestamp
- scanned_at: timestamp
- size_bytes: bigint
- size: text
- files: bigint
- description: text
```

## API Reference

### FileSystem Class

Main class for URI parsing and path resolution.

#### Methods

- `parseUri(uri)` - Parse URI into spaceKey and relativePath
- `resolvePath(uri)` - Resolve URI to absolute file system path
- `resolvePathWithContext(uri)` - Resolve URI with full context information
- `createUri(spaceKey, relativePath)` - Create URI from components
- `pathToUri(absolutePath)` - Convert absolute path back to URI
- `validateUri(uri)` - Check if URI can be resolved
- `getAvailableSpaces()` - List all available spaces

### FileSystemDatabase Class

Manages database operations for spaces and instances.

#### Methods

- `resolveSpaceByKey(spaceKey)` - Get space and instance info by space key
- `getSpacesByInstanceGroup()` - Group spaces by instance
- `getAllSpacesWithInstances()` - Get all spaces with their instances

### SpaceManager Class

Low-level operations for fm_space table.

#### Methods

- `getSpaceById(spaceId)` - Get space by ID
- `getSpaceByKey(spaceKey)` - Get space by space_key
- `getSpacesByInstance(instanceId)` - Get all spaces for an instance
- `createSpace(spaceData)` - Create new space
- `updateSpace(spaceId, updates)` - Update space
- `deleteSpace(spaceId)` - Delete space

### InstanceManager Class

Low-level operations for fm_instance table.

#### Methods

- `getInstanceById(instanceId)` - Get instance by ID
- `getInstanceByName(name)` - Get instance by name
- `getInstanceByInternalKey(internalKey)` - Get instance by internal key
- `getAllInstances()` - Get all instances
- `createInstance(instanceData)` - Create new instance
- `updateInstance(instanceId, updates)` - Update instance
- `deleteInstance(instanceId)` - Delete instance

### StorageSpace Class

Represents a storage space.

#### Methods

- `createUri(relativePath)` - Create URI for relative path
- `getAbsolutePath(relativePath)` - Get absolute path
- `isAccessible()` - Check if space is accessible
- `getInstance()` - Get instance information
- `getStorageInfo()` - Get storage statistics
- `needsScanning(maxAgeHours)` - Check if space needs rescanning
- `toObject()` - Convert to plain object

### StorageInstance Class

Represents a storage server instance.

#### Methods

- `getSshConnectionString(usePublicIp)` - Get SSH connection string
- `isSshAccessible()` - Check SSH accessibility
- `getPreferredIp()` - Get preferred IP (private if available)
- `toObject()` - Convert to plain object

## Error Handling

All methods throw errors with descriptive messages when operations fail:

```javascript
try {
  const path = await fileSystem.resolvePath('invalid01://file.txt');
} catch (error) {
  console.error(error.message); // "Space with key 'invalid01' not found"
}
```

## License

ISC
