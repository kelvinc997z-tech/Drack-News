import React from 'react';
import {Composition, Still} from 'remotion';
import {Film, Cover} from './Film';
export const Root = () => <>
  <Composition id="Circle" component={Film} width={1080} height={1920} fps={30} durationInFrames={1800} />
  <Still id="Cover" component={Cover} width={1080} height={1920} />
</>;
