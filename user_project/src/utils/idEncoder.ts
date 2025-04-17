import { v4 as uuidv4 } from 'uuid';

// Map to store the relationship between UUIDs and order IDs
const uuidToOrderIdMap = new Map<string, number>();
const orderIdToUuidMap = new Map<number, string>();

/**
 * Encodes a numeric order ID to a UUID for use in URLs
 * @param orderId The numeric order ID to encode
 * @returns A UUID string that maps to the order ID
 */
export const encodeOrderId = (orderId: number): string => {
  // Check if we already have a UUID for this order ID
  if (orderIdToUuidMap.has(orderId)) {
    return orderIdToUuidMap.get(orderId)!;
  }

  // Generate a new UUID
  const uuid = uuidv4();
  
  // Store the mapping
  uuidToOrderIdMap.set(uuid, orderId);
  orderIdToUuidMap.set(orderId, uuid);
  
  return uuid;
};

/**
 * Decodes a UUID back to the original numeric order ID
 * @param uuid The UUID string to decode
 * @returns The original numeric order ID or null if not found
 */
export const decodeOrderId = (uuid: string): number | null => {
  return uuidToOrderIdMap.get(uuid) || null;
};

/**
 * A more persistent version of the encoder using localStorage
 * to maintain mappings across page refreshes
 */
export const persistentEncodeOrderId = (orderId: number): string => {
  // Try to get existing mapping from localStorage
  const orderMappings = JSON.parse(localStorage.getItem('orderIdMappings') || '{}');
  
  // Check if we already have a UUID for this order ID
  if (orderMappings[orderId]) {
    return orderMappings[orderId];
  }
  
  // Generate a new UUID
  const uuid = uuidv4();
  
  // Update mappings
  orderMappings[orderId] = uuid;
  
  // Store back in localStorage
  localStorage.setItem('orderIdMappings', JSON.stringify(orderMappings));
  
  return uuid;
};

/**
 * A more persistent version of the decoder using localStorage
 */
export const persistentDecodeOrderId = (uuid: string): number | null => {
  const orderMappings = JSON.parse(localStorage.getItem('orderIdMappings') || '{}');
  
  // Find the order ID that maps to this UUID
  for (const [orderId, mappedUuid] of Object.entries(orderMappings)) {
    if (mappedUuid === uuid) {
      return parseInt(orderId);
    }
  }
  
  return null;
}; 