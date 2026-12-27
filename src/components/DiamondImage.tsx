interface Props {
  shape: string;
  color: string;
}

export default function DiamondImage({ shape, color }: Props) {
  const coloredImages: Record<string, string> = {
    'Pink-Cushion': 'pink-cushion.jpg',
    'Blue-Heart': 'blue-heart.jpg',
    'Yellow-Radiant': 'yellow-radiant.jpg',
  };

  const filename =
    coloredImages[`${color}-${shape}`] ??
    `${shape.toLowerCase()}.jpg`;

  return (
    <img
      src={`/diamonds/${filename}`}
      alt={`${color} ${shape} diamond`}
      className="w-full h-48 object-contain"
      loading="lazy"
    />
  );
}
