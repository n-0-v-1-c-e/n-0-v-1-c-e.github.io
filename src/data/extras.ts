import type {Extra} from '../lib/bibliography';
export const extras: Record<string,Extra> = {
  liu2027simstage: {
    selected: true,
    venue: 'ICLR',
    provisional: true,
    image: '/simstage-method.png',
    thumbnail: '/simstage-method-thumb.png',
    imageAlt: 'SimStage pipeline from a portrait and lighting conditions through video diffusion to a reflectance field for relighting.',
    summary: 'SimStage uses a video diffusion model to predict how a single portrait would look under 331 light directions. Combining these images lets us change the lighting without running the model again.'
  }
};
