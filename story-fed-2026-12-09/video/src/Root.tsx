// Compositions: the episode film (id from episode/meta.json), the ModelGallery for 3D work, and the Cover still.
import React from 'react';
import { Composition, Still } from 'remotion';
import { Film } from './Film';
import { Cover } from './Cover';
import { Story } from './Story';
import { ModelGallery, GALLERY, GALLERY_SECONDS } from './three/ModelGallery';
import { TOTAL, FRAME, withFonts } from './kit';
import META from '../episode/meta.json';

const FilmF = withFonts(Film), GalleryF = withFonts(ModelGallery), CoverF = withFonts(Cover), StoryF = withFonts(Story);
export const RemotionRoot: React.FC = () => <>
  <Composition id={META.composition} component={FilmF} durationInFrames={Math.round(TOTAL * FRAME.fps)} fps={FRAME.fps} width={FRAME.w} height={FRAME.h} />
  <Composition id="ModelGallery" component={GalleryF} durationInFrames={GALLERY.length * GALLERY_SECONDS * FRAME.fps} fps={FRAME.fps} width={FRAME.w} height={FRAME.h} />
  <Still id="Cover" component={CoverF} width={FRAME.w} height={FRAME.h} />
  <Still id="Story" component={StoryF} width={FRAME.w} height={FRAME.h} />
</>;
