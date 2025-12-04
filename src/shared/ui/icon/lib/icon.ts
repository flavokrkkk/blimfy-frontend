import BlimfyOutlined from "../../../../../public/icons/blimfy-icon.svg";
import SmileFace from "../../../../../public/icons/smile/face-smile.svg";
import SmileFaceTired from "../../../../../public/icons/smile/face-tired.svg";
import SmileFaceSurprise from "../../../../../public/icons/smile/face-surprise.svg";
import SmileFaceWink from "../../../../../public/icons/smile/face-smile-wink.svg";
import SmileFaceBeam from "../../../../../public/icons/smile/face-smile-beam.svg";
import SmileFaceTear from "../../../../../public/icons/smile/face-sad-tear.svg";
import SmileFaceSadCry from "../../../../../public/icons/smile/face-sad-cry.svg";
import SmileFaceRollingEyes from "../../../../../public/icons/smile/face-rolling-eyes.svg";
import SmileFaceMeh from "../../../../../public/icons/smile/face-meh.svg";
import SmileFaceLaughWink from "../../../../../public/icons/smile/face-laugh-wink.svg";
import SmileFaceLaughSquint from "../../../../../public/icons/smile/face-laugh-squint.svg";
import SmileFaceLaughBeam from "../../../../../public/icons/smile/face-laugh-beam.svg";
import SmileFaceLaugh from "../../../../../public/icons/smile/face-laugh.svg";
import SmileFaceKissWinkHeart from "../../../../../public/icons/smile/face-kiss-wink-heart.svg";
import SmileFaceKissBeam from "../../../../../public/icons/smile/face-kiss-beam.svg";
import SmileFaceGrinWink from "../../../../../public/icons/smile/face-grin-wink.svg";
import SmileFaceGrinTongueWink from "../../../../../public/icons/smile/face-grin-tongue-wink.svg";
import SmileFaceGrinStars from "../../../../../public/icons/smile/face-grin-stars.svg";
import SmileFaceGrinHearts from "../../../../../public/icons/smile/face-grin-hearts.svg";
import SmileFaceGrinBeamSweat from "../../../../../public/icons/smile/face-grin-beam-sweat.svg";
import SmileFaceGrimace from "../../../../../public/icons/smile/face-grimace.svg";
import SmileFaceDizzy from "../../../../../public/icons/smile/face-dizzy.svg";
import MailVerified from "../../../../../public/premium/mail-verified.svg";

export const enum IconTypes {
  BLIMFY_OUTLINED,
  SMILE_FACE,
  SMILE_FACE_TIRED,
  SMILE_FACE_SURPRISE,
  SMILE_FACE_WINK,
  SMILE_FACE_BEAM,
  SMILE_FACE_TEAR,
  SMILE_FACE_SAD_CRY,
  SMILE_FACE_ROLLING_EYES,
  SMILE_FACE_MEH,
  SMILE_FACE_LAUGH_WINK,
  SMILE_FACE_LAUGH_SQUINT,
  SMILE_FACE_LAUGH_BEM,
  SMILE_FACE_LAUGH,
  SMILE_FACE_KISS_WINK_HEART,
  SMILE_FACE_KISS_BEAM,
  SMILE_FACE_GRIN_WINK,
  SMILE_FACE_GRIN_TONGUE_WNIK,
  SMILE_FACE_GRIN_STARS,
  SMILE_FACE_GRIN_HEARTS,
  SMILE_FACE_GRIN_BEAM_SWEAT,
  SMILE_FACE_GRIMACE,
  SMILE_FACE_DIZZY,
  MAIL_VERIFIED,
}

export type IconDictionaryType = {
  [key in IconTypes]: React.FunctionComponent<React.SVGAttributes<SVGElement>>;
};

export const IconDictionary: IconDictionaryType = {
  [IconTypes.MAIL_VERIFIED]: MailVerified as unknown as React.FunctionComponent<
    React.SVGAttributes<SVGElement>
  >,
  [IconTypes.SMILE_FACE_DIZZY]:
    SmileFaceDizzy as unknown as React.FunctionComponent<
      React.SVGAttributes<SVGElement>
    >,
  [IconTypes.SMILE_FACE_GRIMACE]:
    SmileFaceGrimace as unknown as React.FunctionComponent<
      React.SVGAttributes<SVGElement>
    >,
  [IconTypes.SMILE_FACE_GRIN_BEAM_SWEAT]:
    SmileFaceGrinBeamSweat as unknown as React.FunctionComponent<
      React.SVGAttributes<SVGElement>
    >,
  [IconTypes.SMILE_FACE_GRIN_HEARTS]:
    SmileFaceGrinHearts as unknown as React.FunctionComponent<
      React.SVGAttributes<SVGElement>
    >,
  [IconTypes.SMILE_FACE_GRIN_STARS]:
    SmileFaceGrinStars as unknown as React.FunctionComponent<
      React.SVGAttributes<SVGElement>
    >,
  [IconTypes.SMILE_FACE_GRIN_TONGUE_WNIK]:
    SmileFaceGrinTongueWink as unknown as React.FunctionComponent<
      React.SVGAttributes<SVGElement>
    >,
  [IconTypes.SMILE_FACE_GRIN_WINK]:
    SmileFaceGrinWink as unknown as React.FunctionComponent<
      React.SVGAttributes<SVGElement>
    >,
  [IconTypes.SMILE_FACE_KISS_BEAM]:
    SmileFaceKissBeam as unknown as React.FunctionComponent<
      React.SVGAttributes<SVGElement>
    >,
  [IconTypes.SMILE_FACE_KISS_WINK_HEART]:
    SmileFaceKissWinkHeart as unknown as React.FunctionComponent<
      React.SVGAttributes<SVGElement>
    >,
  [IconTypes.SMILE_FACE_LAUGH]:
    SmileFaceLaugh as unknown as React.FunctionComponent<
      React.SVGAttributes<SVGElement>
    >,
  [IconTypes.SMILE_FACE_LAUGH_BEM]:
    SmileFaceLaughBeam as unknown as React.FunctionComponent<
      React.SVGAttributes<SVGElement>
    >,
  [IconTypes.SMILE_FACE_LAUGH_SQUINT]:
    SmileFaceLaughSquint as unknown as React.FunctionComponent<
      React.SVGAttributes<SVGElement>
    >,
  [IconTypes.SMILE_FACE_LAUGH_WINK]:
    SmileFaceLaughWink as unknown as React.FunctionComponent<
      React.SVGAttributes<SVGElement>
    >,
  [IconTypes.SMILE_FACE_MEH]:
    SmileFaceMeh as unknown as React.FunctionComponent<
      React.SVGAttributes<SVGElement>
    >,
  [IconTypes.BLIMFY_OUTLINED]:
    BlimfyOutlined as unknown as React.FunctionComponent<
      React.SVGAttributes<SVGElement>
    >,
  [IconTypes.SMILE_FACE]: SmileFace as unknown as React.FunctionComponent<
    React.SVGAttributes<SVGElement>
  >,
  [IconTypes.SMILE_FACE_TIRED]:
    SmileFaceTired as unknown as React.FunctionComponent<
      React.SVGAttributes<SVGElement>
    >,
  [IconTypes.SMILE_FACE_SURPRISE]:
    SmileFaceSurprise as unknown as React.FunctionComponent<
      React.SVGAttributes<SVGElement>
    >,
  [IconTypes.SMILE_FACE_WINK]:
    SmileFaceWink as unknown as React.FunctionComponent<
      React.SVGAttributes<SVGElement>
    >,
  [IconTypes.SMILE_FACE_BEAM]:
    SmileFaceBeam as unknown as React.FunctionComponent<
      React.SVGAttributes<SVGElement>
    >,
  [IconTypes.SMILE_FACE_TEAR]:
    SmileFaceTear as unknown as React.FunctionComponent<
      React.SVGAttributes<SVGElement>
    >,
  [IconTypes.SMILE_FACE_SAD_CRY]:
    SmileFaceSadCry as unknown as React.FunctionComponent<
      React.SVGAttributes<SVGElement>
    >,
  [IconTypes.SMILE_FACE_ROLLING_EYES]:
    SmileFaceRollingEyes as unknown as React.FunctionComponent<
      React.SVGAttributes<SVGElement>
    >,
};
export const enum IconSizes {
  SMALL,
  MEDIUM,
  LARGE,
}

interface IconSize {
  width: number;
  stroke: number;
}

export const IconSizeValues: Record<IconSizes, IconSize> = {
  [IconSizes.SMALL]: {
    width: 16,
    stroke: 1,
  },
  [IconSizes.MEDIUM]: {
    width: 24,
    stroke: 1.5,
  },
  [IconSizes.LARGE]: {
    width: 36,
    stroke: 2.25,
  },
};

export interface IconSizeWithHeight extends IconSize {
  height?: number;
}

export interface IResponsiveSizes {
  base?: IconSizeWithHeight;
  md?: IconSizeWithHeight;
  lg?: IconSizeWithHeight;
  xl?: IconSizeWithHeight;
  xxl?: IconSizeWithHeight;
}

export const enum IconRotation {
  DEG_0,
  DEG_45,
  DEG_90,
  DEG_180,
  DEG_270,
}

export const IconRotationClasses: Record<IconRotation, string> = {
  [IconRotation.DEG_0]: "rotate-0",
  [IconRotation.DEG_45]: "rotate-45",
  [IconRotation.DEG_90]: "rotate-90",
  [IconRotation.DEG_180]: "rotate-180",
  [IconRotation.DEG_270]: "rotate-270",
};
