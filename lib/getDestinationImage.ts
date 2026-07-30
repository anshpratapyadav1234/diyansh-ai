export async function getDestinationImage(destination: string) {
  return `https://source.unsplash.com/600x400/?${encodeURIComponent(
    destination
  )},travel`;
}