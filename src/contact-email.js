// The address is decoded from a separate module only after a visitor requests it.
export function getEmailAddress() {
  const addressBytes = Uint8Array.of(115, 101, 114, 118, 105, 99, 101, 64, 104, 103, 48, 46, 120, 121, 122)
  return new TextDecoder().decode(addressBytes)
}
