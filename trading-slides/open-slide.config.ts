import type { OpenSlideConfig } from '@open-slide/core';

const openSlideConfig: OpenSlideConfig = {
  base: process.env.OPEN_SLIDE_BASE ?? '/',
};

export default openSlideConfig;
