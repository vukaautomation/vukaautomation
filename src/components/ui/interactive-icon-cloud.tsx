import { Cloud, ICloud } from 'react-icon-cloud';
import { ALL_STACK_ITEMS, StackLogoItem } from '@/src/data/stackCatalog';

export const cloudProps: Omit<ICloud, 'children'> = {
  containerProps: {
    style: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
      paddingTop: 12,
      paddingBottom: 12,
    },
  },
  options: {
    reverse: true,
    depth: 1,
    wheelZoom: false,
    imageScale: 1.25,
    imageMode: 'image',
    activeCursor: 'pointer',
    tooltip: 'native',
    initial: [0.08, -0.08],
    clickToFront: 500,
    tooltipDelay: 0,
    outlineColour: '#0000',
    maxSpeed: 0.032,
    minSpeed: 0.014,
  },
};

export interface DynamicCloudProps {
  items?: StackLogoItem[];
  onSelectStack?: (slug: string) => void;
}

export function InteractiveIconCloud({
  items = ALL_STACK_ITEMS,
  onSelectStack,
}: DynamicCloudProps) {
  return (
    <Cloud {...cloudProps}>
      {items.map((item) => (
        <a
          key={item.slug}
          href={`#stack-item-${item.slug}`}
          title={item.name}
          onClick={(e) => {
            e.preventDefault();
            onSelectStack?.(item.slug);
          }}
        >
          <img
            src={item.cloudSrc}
            alt={item.name}
            width={54}
            height={54}
            loading="eager"
          />
        </a>
      ))}
    </Cloud>
  );
}

export default InteractiveIconCloud;
