import { init as ogInit, resume, close, appProps, syncProps } from './library';
import type {
  DEFAULT_EXPLORER,
  FormProps,
  IInit,
  JupiterPlugin,
  SwapMode,
  WidgetPosition,
  WidgetSize,
} from './types';
import type { IForm, QuoteResponse, SwapResult, SwappingStatus } from './contexts/SwapContext';
import type { Screens } from './contexts/ScreenProvider';

import { RenderJupiter } from '.';

async function init(props: IInit) {
  // Populate Jupiter object into window object
  (window as any).Jupiter = { init, resume, close, appProps, syncProps };
  // Populate JupiterRenderer into window object
  (window as any).JupiterRenderer = {
    RenderJupiter: RenderJupiter,
  };

  // Call original init function
  await ogInit(props);
}

export { init, resume, close, appProps, syncProps };

export type {
  DEFAULT_EXPLORER,
  FormProps,
  IForm,
  IInit,
  JupiterPlugin,
  QuoteResponse,
  Screens,
  SwapMode,
  SwapResult,
  SwappingStatus,
  WidgetPosition,
  WidgetSize,
};
