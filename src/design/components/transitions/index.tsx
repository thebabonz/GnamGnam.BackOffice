import type React from "react";

import {
Fade as MUIFade,
Grow as MUIGrow,
Zoom as MUIZoom,
Slide as MUISlide,
Collapse as MUICollapse,
} from "@mui/material";

export type { TransitionProps } from '@mui/material/transitions';

// ------------------------------------------------------------
// MUI Transitions only – re-export with typed props
// Pattern:
// export type XxxProps = React.ComponentProps<typeof MUIXxx>
// export const Xxx = MUIXxx
// ------------------------------------------------------------


export type CollapseProps = React.ComponentProps<typeof MUICollapse>;
export const Collapse = MUICollapse;


export type FadeProps = React.ComponentProps<typeof MUIFade>;
export const Fade = MUIFade;


export type GrowProps = React.ComponentProps<typeof MUIGrow>;
export const Grow = MUIGrow;


export type SlideProps = React.ComponentProps<typeof MUISlide>;
export const Slide = MUISlide;


export type ZoomProps = React.ComponentProps<typeof MUIZoom>;
export const Zoom = MUIZoom;