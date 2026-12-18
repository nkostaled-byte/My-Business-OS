// My Business OS icon set — customised from Iconsax Free (rounded / twotone).
// Source: https://app.iconsax.io/ (free tier only).
// Modifications: 24px grid, 92% optical scale, 1.85 stroke weight (≈1.7 effective),
// rounded caps and joins, 0.36 duotone opacity, currentColor, simplified wrappers,
// plus custom composites (X and ArrowUpRight are rotated derivatives).
import React from 'react';

export interface IconProps extends Omit<React.SVGProps<SVGSVGElement>, 'children'> {
  /** Square size in px or CSS length. Defaults to 24; Tailwind w-/h- classes still win. */
  size?: number | string;
}

export type IconComponent = React.FC<IconProps>;

function makeIcon(displayName: string, content: React.ReactNode): IconComponent {
  const Icon: IconComponent = ({ size, width, height, ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size ?? width ?? 24}
      height={size ?? height ?? 24}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      data-my-icon={displayName}
      {...props}
    >
      <g transform="translate(0.96 0.96) scale(0.92)">
        ${content}
      </g>
    </svg>
  );
  Icon.displayName = displayName;
  return Icon;
}

export const Activity: IconComponent = makeIcon('Activity', (
      <>
        <g>
        <path d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z" stroke="currentColor"/>
        <path opacity="0.36" d="M7.33008 14.4898L9.71008 11.3998C10.0501 10.9598 10.6801 10.8798 11.1201 11.2198L12.9501 12.6598C13.3901 12.9998 14.0201 12.9198 14.3601 12.4898L16.6701 9.50977" stroke="currentColor"/>
        </g>
      </>
    ));

export const AlertCircle: IconComponent = makeIcon('AlertCircle', (
      <>
        <g>
        <path opacity="0.36" d="M12 7.75V13" stroke="currentColor"/>
        <path d="M21.0802 8.58003V15.42C21.0802 16.54 20.4802 17.58 19.5102 18.15L13.5702 21.58C12.6002 22.14 11.4002 22.14 10.4202 21.58L4.48016 18.15C3.51016 17.59 2.91016 16.55 2.91016 15.42V8.58003C2.91016 7.46003 3.51016 6.41999 4.48016 5.84999L10.4202 2.42C11.3902 1.86 12.5902 1.86 13.5702 2.42L19.5102 5.84999C20.4802 6.41999 21.0802 7.45003 21.0802 8.58003Z" stroke="currentColor"/>
        <path opacity="0.36" d="M12 16.1992V16.2992" stroke="currentColor"/>
        </g>
      </>
    ));

export const AlertTriangle: IconComponent = makeIcon('AlertTriangle', (
      <>
        <g>
        <path opacity="0.36" d="M12 9V14" stroke="currentColor"/>
        <path d="M11.9999 21.4093H5.93993C2.46993 21.4093 1.01993 18.9293 2.69993 15.8993L5.81993 10.2793L8.75993 4.9993C10.5399 1.7893 13.4599 1.7893 15.2399 4.9993L18.1799 10.2893L21.2999 15.9093C22.9799 18.9393 21.5199 21.4193 18.0599 21.4193H11.9999V21.4093Z" stroke="currentColor"/>
        <path opacity="0.36" d="M11.9946 17H12.0036" stroke="currentColor"/>
        </g>
      </>
    ));

export const Archive: IconComponent = makeIcon('Archive', (
      <>
        <g>
        <path opacity="0.36" d="M9.25 9.05078C11.03 9.70078 12.97 9.70078 14.75 9.05078" stroke="currentColor"/>
        <path d="M16.8198 2H7.17982C5.04982 2 3.31982 3.74 3.31982 5.86V19.95C3.31982 21.75 4.60982 22.51 6.18982 21.64L11.0698 18.93C11.5898 18.64 12.4298 18.64 12.9398 18.93L17.8198 21.64C19.3998 22.52 20.6898 21.76 20.6898 19.95V5.86C20.6798 3.74 18.9498 2 16.8198 2Z" stroke="currentColor"/>
        <path d="M16.8198 2H7.17982C5.04982 2 3.31982 3.74 3.31982 5.86V19.95C3.31982 21.75 4.60982 22.51 6.18982 21.64L11.0698 18.93C11.5898 18.64 12.4298 18.64 12.9398 18.93L17.8198 21.64C19.3998 22.52 20.6898 21.76 20.6898 19.95V5.86C20.6798 3.74 18.9498 2 16.8198 2Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const ArrowDownToLine: IconComponent = makeIcon('ArrowDownToLine', (
      <>
        <path d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z" stroke="currentColor"/>
        <path opacity="0.36" d="M8.46997 10.6396L12 14.1596L15.53 10.6396" stroke="currentColor"/>
      </>
    ));

export const ArrowLeft: IconComponent = makeIcon('ArrowLeft', (
      <>
        <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor"/>
        <path opacity="0.36" d="M20.5 12H3.67004" stroke="currentColor"/>
      </>
    ));

export const ArrowRight: IconComponent = makeIcon('ArrowRight', (
      <>
        <path d="M14.4301 5.92969L20.5001 11.9997L14.4301 18.0697" stroke="currentColor"/>
        <path opacity="0.36" d="M3.5 12H20.33" stroke="currentColor"/>
      </>
    ));

export const ArrowUpRight: IconComponent = makeIcon('ArrowUpRight', (
      <>
        <g transform="rotate(45 12 12)">
        <path d="M18.0701 9.57L12.0001 3.5L5.93005 9.57" stroke="currentColor"/>
        <path opacity="0.36" d="M12 20.4999V3.66992" stroke="currentColor"/>
        </g>
      </>
    ));

export const Award: IconComponent = makeIcon('Award', (
      <>
        <g>
        <path d="M19 9C19 10.45 18.57 11.78 17.83 12.89C16.75 14.49 15.04 15.62 13.05 15.91C12.71 15.97 12.36 16 12 16C11.64 16 11.29 15.97 10.95 15.91C8.96 15.62 7.25 14.49 6.17 12.89C5.43 11.78 5 10.45 5 9C5 5.13 8.13 2 12 2C15.87 2 19 5.13 19 9Z" stroke="currentColor"/>
        <path opacity="0.36" d="M21.2501 18.4704L19.6001 18.8604C19.2301 18.9504 18.9401 19.2304 18.8601 19.6004L18.5101 21.0704C18.3201 21.8704 17.3001 22.1104 16.7701 21.4804L12.0001 16.0004L7.23008 21.4904C6.70008 22.1204 5.68008 21.8804 5.49008 21.0804L5.14008 19.6104C5.05008 19.2404 4.76008 18.9504 4.40008 18.8704L2.75008 18.4804C1.99008 18.3004 1.72008 17.3504 2.27008 16.8004L6.17008 12.9004C7.25008 14.5004 8.96008 15.6304 10.9501 15.9204C11.2901 15.9804 11.6401 16.0104 12.0001 16.0104C12.3601 16.0104 12.7101 15.9804 13.0501 15.9204C15.0401 15.6304 16.7501 14.5004 17.8301 12.9004L21.7301 16.8004C22.2801 17.3404 22.0101 18.2904 21.2501 18.4704Z" stroke="currentColor"/>
        <path opacity="0.36" d="M12.58 5.98L13.17 7.15999C13.25 7.31999 13.46 7.48 13.65 7.51L14.72 7.68999C15.4 7.79999 15.56 8.3 15.07 8.79L14.24 9.61998C14.1 9.75998 14.02 10.03 14.07 10.23L14.31 11.26C14.5 12.07 14.07 12.39 13.35 11.96L12.35 11.37C12.17 11.26 11.87 11.26 11.69 11.37L10.69 11.96C9.96997 12.38 9.53997 12.07 9.72997 11.26L9.96997 10.23C10.01 10.04 9.93997 9.75998 9.79997 9.61998L8.96997 8.79C8.47997 8.3 8.63997 7.80999 9.31997 7.68999L10.39 7.51C10.57 7.48 10.78 7.31999 10.86 7.15999L11.45 5.98C11.74 5.34 12.26 5.34 12.58 5.98Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const Banknote: IconComponent = makeIcon('Banknote', (
      <>
        <g>
        <path d="M17 20.5H7C4 20.5 2 19 2 15.5V8.5C2 5 4 3.5 7 3.5H17C20 3.5 22 5 22 8.5V15.5C22 19 20 20.5 17 20.5Z" stroke="currentColor"/>
        <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="currentColor"/>
        <path opacity="0.36" d="M5.5 9.5V14.5" stroke="currentColor"/>
        <path opacity="0.36" d="M18.5 9.5V14.5" stroke="currentColor"/>
        </g>
      </>
    ));

export const Bell: IconComponent = makeIcon('Bell', (
      <>
        <g>
        <g opacity="0.36">
        <path d="M6.23047 8.78C7.67047 9.11 8.66047 10.45 8.66047 12" stroke="currentColor"/>
        <path d="M8.66992 12C8.66992 10.11 10.1099 8.67 11.9999 8.67C13.8899 8.67 15.3299 10.11 15.3299 12" stroke="currentColor"/>
        <path d="M15.3301 12C15.3301 10.44 16.4401 9.27999 17.8901 8.93999" stroke="currentColor"/>
        </g>
        <path d="M20.8896 17.56V16.78C20.8896 16.22 20.5596 15.78 19.9996 15.45L19.2196 15.12C18.7796 15.01 18.4396 14.68 18.4396 14.23L17.7696 7.9C17.5496 6.34 16.5496 5.12 15.0996 4.46L13.6596 3.9C13.2196 3.68 12.8796 3.23 12.7696 2.79L12.5496 2.01H11.4396L11.2196 2.79C11.1096 3.23 10.7796 3.68 10.3296 3.9L8.88961 4.46C7.44961 5.13 6.44961 6.35 6.21961 7.9L5.54961 14.23C5.54961 14.67 5.21961 15.01 4.76961 15.12L3.98961 15.45C3.42961 15.78 3.09961 16.23 3.09961 16.78V17.56H20.8796H20.8896Z" stroke="currentColor"/>
        <path opacity="0.36" d="M7.56055 17.56C7.56055 20 9.56055 22 12.0005 22C14.4405 22 16.4405 20 16.4405 17.56" stroke="currentColor"/>
        </g>
      </>
    ));

export const BellRing: IconComponent = makeIcon('BellRing', (
      <>
        <g>
        <path opacity="0.36" d="M12 6.43945V9.76945" stroke="currentColor"/>
        <path d="M12.0199 2C8.3399 2 5.3599 4.98 5.3599 8.66V10.76C5.3599 11.44 5.0799 12.46 4.7299 13.04L3.4599 15.16C2.6799 16.47 3.2199 17.93 4.6599 18.41C9.4399 20 14.6099 20 19.3899 18.41C20.7399 17.96 21.3199 16.38 20.5899 15.16L19.3199 13.04C18.9699 12.46 18.6899 11.43 18.6899 10.76V8.66C18.6799 5 15.6799 2 12.0199 2Z" stroke="currentColor"/>
        <path opacity="0.36" d="M15.3299 18.8203C15.3299 20.6503 13.8299 22.1503 11.9999 22.1503C11.0899 22.1503 10.2499 21.7703 9.64992 21.1703C9.04992 20.5703 8.66992 19.7303 8.66992 18.8203" stroke="currentColor"/>
        </g>
      </>
    ));

export const BookOpen: IconComponent = makeIcon('BookOpen', (
      <>
        <g>
        <path d="M22 16.7397V4.6697C22 3.4697 21.02 2.5797 19.83 2.6797H19.77C17.67 2.8597 14.48 3.9297 12.7 5.0497L12.53 5.1597C12.24 5.3397 11.76 5.3397 11.47 5.1597L11.22 5.0097C9.44 3.8997 6.26 2.8397 4.16 2.6697C2.97 2.5697 2 3.4697 2 4.6597V16.7397C2 17.6997 2.78 18.5997 3.74 18.7197L4.03 18.7597C6.2 19.0497 9.55 20.1497 11.47 21.1997L11.51 21.2197C11.78 21.3697 12.21 21.3697 12.47 21.2197C14.39 20.1597 17.75 19.0497 19.93 18.7597L20.26 18.7197C21.22 18.5997 22 17.6997 22 16.7397Z" stroke="currentColor"/>
        <path opacity="0.36" d="M12 5.49023V20.4902" stroke="currentColor"/>
        <path opacity="0.36" d="M7.75 8.49023H5.5" stroke="currentColor"/>
        <path opacity="0.36" d="M8.5 11.4902H5.5" stroke="currentColor"/>
        </g>
      </>
    ));

export const Bot: IconComponent = makeIcon('Bot', (
      <>
        <g>
        <path d="M8.47004 5.41003L7.33004 5.67003C6.51004 5.86003 5.87004 6.50003 5.68004 7.32003L5.41004 8.46003C5.38004 8.58003 5.21004 8.58003 5.18004 8.46003L4.92004 7.32003C4.73004 6.50003 4.09004 5.86003 3.27004 5.67003L2.13004 5.40003C2.01004 5.37003 2.01004 5.20003 2.13004 5.17003L3.27004 4.91003C4.09004 4.72003 4.73004 4.08003 4.92004 3.26003L5.19004 2.12003C5.22004 2.00003 5.39004 2.00003 5.42004 2.12003L5.68004 3.26003C5.87004 4.08003 6.51004 4.72003 7.33004 4.91003L8.47004 5.18003C8.59004 5.21003 8.59004 5.38003 8.47004 5.41003Z" stroke="currentColor"/>
        <path d="M12 4.5H19C21 4.5 22 5.84 22 7.5V12.5C22 14.16 21 15.5 19 15.5H5C3 15.5 2 14.16 2 12.5V10" stroke="currentColor"/>
        <path opacity="0.36" d="M7.5 12.5H16.5" stroke="currentColor"/>
        <path opacity="0.36" d="M17 8H15" stroke="currentColor"/>
        <path opacity="0.36" d="M8 19V21" stroke="currentColor"/>
        <path opacity="0.36" d="M12 19V21" stroke="currentColor"/>
        <path opacity="0.36" d="M16 19V21" stroke="currentColor"/>
        </g>
      </>
    ));

export const Boxes: IconComponent = makeIcon('Boxes', (
      <>
        <g>
        <g opacity="0.36">
        <path d="M3.16992 7.44141L11.9999 12.5514L20.7699 7.47141" stroke="currentColor"/>
        <path d="M12 21.611V12.541" stroke="currentColor"/>
        </g>
        <path d="M9.93014 2.4793L4.59014 5.4393C3.38014 6.1093 2.39014 7.7893 2.39014 9.1693V14.8193C2.39014 16.1993 3.38014 17.8793 4.59014 18.5493L9.93014 21.5193C11.0701 22.1493 12.9401 22.1493 14.0801 21.5193L19.4201 18.5493C20.6301 17.8793 21.6201 16.1993 21.6201 14.8193V9.1693C21.6201 7.7893 20.6301 6.1093 19.4201 5.4393L14.0801 2.4693C12.9301 1.8393 11.0701 1.8393 9.93014 2.4793Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const BrainCircuit: IconComponent = makeIcon('BrainCircuit', (
      <>
        <g>
        <path d="M9.6 20H14.4C18.4 20 20 18.4 20 14.4V9.6C20 5.6 18.4 4 14.4 4H9.6C5.6 4 4 5.6 4 9.6V14.4C4 18.4 5.6 20 9.6 20Z" stroke="currentColor"/>
        <path opacity="0.36" d="M10.5 17H13.5C16 17 17 16 17 13.5V10.5C17 8 16 7 13.5 7H10.5C8 7 7 8 7 10.5V13.5C7 16 8 17 10.5 17Z" stroke="currentColor"/>
        <path opacity="0.36" d="M8.00977 4V2" stroke="currentColor"/>
        <path opacity="0.36" d="M12 4V2" stroke="currentColor"/>
        <path opacity="0.36" d="M16 4V2" stroke="currentColor"/>
        <path opacity="0.36" d="M20 8H22" stroke="currentColor"/>
        <path opacity="0.36" d="M20 12H22" stroke="currentColor"/>
        <path opacity="0.36" d="M20 16H22" stroke="currentColor"/>
        <path opacity="0.36" d="M16 20V22" stroke="currentColor"/>
        <path opacity="0.36" d="M12.0098 20V22" stroke="currentColor"/>
        <path opacity="0.36" d="M8.00977 20V22" stroke="currentColor"/>
        <path opacity="0.36" d="M2 8H4" stroke="currentColor"/>
        <path opacity="0.36" d="M2 12H4" stroke="currentColor"/>
        <path opacity="0.36" d="M2 16H4" stroke="currentColor"/>
        </g>
      </>
    ));

export const Briefcase: IconComponent = makeIcon('Briefcase', (
      <>
        <g>
        <path d="M7.99983 22H15.9998C20.0198 22 20.7398 20.39 20.9498 18.43L21.6998 10.43C21.9698 7.99 21.2698 6 16.9998 6H6.99983C2.72983 6 2.02983 7.99 2.29983 10.43L3.04983 18.43C3.25983 20.39 3.97983 22 7.99983 22Z" stroke="currentColor"/>
        <path opacity="0.36" d="M8 6V5.2C8 3.43 8 2 11.2 2H12.8C16 2 16 3.43 16 5.2V6" stroke="currentColor"/>
        <g opacity="0.36">
        <path d="M14 13V14C14 14.01 14 14.01 14 14.02C14 15.11 13.99 16 12 16C10.02 16 10 15.12 10 14.03V13C10 12 10 12 11 12H13C14 12 14 12 14 13Z" stroke="currentColor"/>
        <path d="M21.65 11C19.34 12.68 16.7 13.68 14 14.02" stroke="currentColor"/>
        <path d="M2.61914 11.2695C4.86914 12.8095 7.40914 13.7395 9.99914 14.0295" stroke="currentColor"/>
        </g>
        </g>
      </>
    ));

export const BriefcaseBusiness = Briefcase;
export const Building: IconComponent = makeIcon('Building', (
      <>
        <g>
        <path d="M12.4997 22.0003H4.07973C2.91973 22.0003 1.96973 21.0703 1.96973 19.9303V5.09035C1.96973 2.47035 3.91973 1.28035 6.30973 2.45035L10.7497 4.63035C11.7097 5.10035 12.4997 6.35035 12.4997 7.41035V22.0003Z" stroke="currentColor"/>
        <path d="M21.9695 15.0599V18.8399C21.9695 20.9999 20.9695 21.9999 18.8095 21.9999H12.4995V10.4199L12.9695 10.5199L17.4695 11.5299L19.4995 11.9799C20.8195 12.2699 21.8995 12.9499 21.9595 14.8699C21.9695 14.9299 21.9695 14.9899 21.9695 15.0599Z" stroke="currentColor"/>
        <path opacity="0.36" d="M5.49951 9H8.96951" stroke="currentColor"/>
        <path opacity="0.36" d="M5.49951 13H8.96951" stroke="currentColor"/>
        <path d="M17.4697 11.5295V14.7495C17.4697 15.9895 16.4597 16.9995 15.2197 16.9995C13.9797 16.9995 12.9697 15.9895 12.9697 14.7495V10.5195L17.4697 11.5295Z" stroke="currentColor"/>
        <path d="M21.9597 14.8713C21.8997 16.0513 20.9197 17.0013 19.7197 17.0013C18.4797 17.0013 17.4697 15.9913 17.4697 14.7513V11.5312L19.4997 11.9812C20.8197 12.2712 21.8997 12.9513 21.9597 14.8713Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const Building2: IconComponent = makeIcon('Building2', (
      <>
        <g>
        <path d="M2 22H22" stroke="currentColor"/>
        <path d="M15.01 21.9898L3.01001 22.0099L3 7.06986C3 6.39986 3.34001 5.77983 3.89001 5.40983L7.89001 2.73984C8.56001 2.28984 9.43999 2.28984 10.11 2.73984L14.11 5.40983C14.67 5.77983 15 6.39986 15 7.06986L15.01 21.9898Z" stroke="currentColor"/>
        <path opacity="0.36" d="M19.98 22.01V18" stroke="currentColor"/>
        <path d="M20 12C18.9 12 18 12.9 18 14V16C18 17.1 18.9 18 20 18C21.1 18 22 17.1 22 16V14C22 12.9 21.1 12 20 12Z" stroke="currentColor"/>
        <path d="M3 14H15" stroke="currentColor"/>
        <path opacity="0.36" d="M9 22V18.25" stroke="currentColor"/>
        <path opacity="0.36" d="M9 10.5C9.82843 10.5 10.5 9.82843 10.5 9C10.5 8.17157 9.82843 7.5 9 7.5C8.17157 7.5 7.5 8.17157 7.5 9C7.5 9.82843 8.17157 10.5 9 10.5Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const CalendarDays: IconComponent = makeIcon('CalendarDays', (
      <>
        <g>
        <path d="M3 18V8C3 5.8 4.8 4 7 4H17C19.2 4 21 5.8 21 8V18C21 20.2 19.2 22 17 22H7C4.8 22 3 20.2 3 18Z" stroke="currentColor"/>
        <path opacity="0.36" d="M15.5 6V2" stroke="currentColor"/>
        <path opacity="0.36" d="M8.5 6V2" stroke="currentColor"/>
        <g opacity="0.36">
        <path d="M8.80078 14C9.90078 14 10.8008 13.1 10.8008 12C10.8008 10.9 9.90078 10 8.80078 10C7.70078 10 6.80078 10.9 6.80078 12" stroke="currentColor"/>
        <path d="M6.80078 16C6.80078 17.1 7.70078 18 8.80078 18C9.90078 18 10.8008 17.1 10.8008 16C10.8008 14.9 9.90078 14 8.80078 14" stroke="currentColor"/>
        </g>
        <path opacity="0.36" d="M17.2008 18V10L13.8008 13.4" stroke="currentColor"/>
        </g>
      </>
    ));

export const CalendarPlus: IconComponent = makeIcon('CalendarPlus', (
      <>
        <g>
        <path d="M8 2V5" stroke="currentColor"/>
        <path d="M16 2V5" stroke="currentColor"/>
        <path opacity="0.36" d="M3.5 9.08984H20.5" stroke="currentColor"/>
        <path d="M18 23C20.2091 23 22 21.2091 22 19C22 16.7909 20.2091 15 18 15C15.7909 15 14 16.7909 14 19C14 21.2091 15.7909 23 18 23Z" stroke="currentColor"/>
        <path d="M19.4898 19.0508H16.5098" stroke="currentColor"/>
        <path d="M18 17.5898V20.5798" stroke="currentColor"/>
        <path d="M21 8.5V16.36C20.27 15.53 19.2 15 18 15C15.79 15 14 16.79 14 19C14 19.75 14.21 20.46 14.58 21.06C14.79 21.42 15.06 21.74 15.37 22H8C4.5 22 3 20 3 17V8.5C3 5.5 4.5 3.5 8 3.5H16C19.5 3.5 21 5.5 21 8.5Z" stroke="currentColor"/>
        <path opacity="0.36" d="M11.9955 13.6992H12.0045" stroke="currentColor"/>
        <path opacity="0.36" d="M8.29431 13.6992H8.30329" stroke="currentColor"/>
        <path opacity="0.36" d="M8.29443 16.6992H8.30342" stroke="currentColor"/>
        </g>
      </>
    ));

export const ChartNoAxesCombined: IconComponent = makeIcon('ChartNoAxesCombined', (
      <>
        <g>
        <path d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z" stroke="currentColor"/>
        <path opacity="0.36" d="M15.5 18.5C16.6 18.5 17.5 17.6 17.5 16.5V7.5C17.5 6.4 16.6 5.5 15.5 5.5C14.4 5.5 13.5 6.4 13.5 7.5V16.5C13.5 17.6 14.39 18.5 15.5 18.5Z" stroke="currentColor"/>
        <path opacity="0.36" d="M8.5 18.5C9.6 18.5 10.5 17.6 10.5 16.5V13C10.5 11.9 9.6 11 8.5 11C7.4 11 6.5 11.9 6.5 13V16.5C6.5 17.6 7.39 18.5 8.5 18.5Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const Check: IconComponent = makeIcon('Check', (
      <>
        <g>
        <path d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z" stroke="currentColor"/>
        <path opacity="0.36" d="M7.75 11.9999L10.58 14.8299L16.25 9.16992" stroke="currentColor"/>
        </g>
      </>
    ));

export const CheckCircle = Check;
export const CheckCircle2: IconComponent = makeIcon('CheckCircle2', (
      <>
        <g>
        <path opacity="0.36" d="M8.37988 12.0001L10.7899 14.4201L15.6199 9.58008" stroke="currentColor"/>
        <path d="M10.7499 2.45031C11.4399 1.86031 12.5699 1.86031 13.2699 2.45031L14.8499 3.81031C15.1499 4.07031 15.7099 4.28031 16.1099 4.28031H17.8099C18.8699 4.28031 19.7399 5.15031 19.7399 6.21031V7.91031C19.7399 8.30031 19.9499 8.87031 20.2099 9.17031L21.5699 10.7503C22.1599 11.4403 22.1599 12.5703 21.5699 13.2703L20.2099 14.8503C19.9499 15.1503 19.7399 15.7103 19.7399 16.1103V17.8103C19.7399 18.8703 18.8699 19.7403 17.8099 19.7403H16.1099C15.7199 19.7403 15.1499 19.9503 14.8499 20.2103L13.2699 21.5703C12.5799 22.1603 11.4499 22.1603 10.7499 21.5703L9.16988 20.2103C8.86988 19.9503 8.30988 19.7403 7.90988 19.7403H6.17988C5.11988 19.7403 4.24988 18.8703 4.24988 17.8103V16.1003C4.24988 15.7103 4.03988 15.1503 3.78988 14.8503L2.43988 13.2603C1.85988 12.5703 1.85988 11.4503 2.43988 10.7603L3.78988 9.17031C4.03988 8.87031 4.24988 8.31031 4.24988 7.92031V6.20031C4.24988 5.14031 5.11988 4.27031 6.17988 4.27031H7.90988C8.29988 4.27031 8.86988 4.06031 9.16988 3.80031L10.7499 2.45031Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const CheckSquare: IconComponent = makeIcon('CheckSquare', (
      <>
        <g>
        <path d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z" stroke="currentColor"/>
        <path opacity="0.36" d="M7.75 11.9999L10.58 14.8299L16.25 9.16992" stroke="currentColor"/>
        </g>
      </>
    ));

export const ChevronDown: IconComponent = makeIcon('ChevronDown', (
      <>
        <path d="M19.92 8.9502L13.4 15.4702C12.63 16.2402 11.37 16.2402 10.6 15.4702L4.07996 8.9502" stroke="currentColor"/>
      </>
    ));

export const ChevronLeft: IconComponent = makeIcon('ChevronLeft', (
      <>
        <path d="M15 19.9201L8.47997 13.4001C7.70997 12.6301 7.70997 11.3701 8.47997 10.6001L15 4.08008" stroke="currentColor"/>
      </>
    ));

export const ChevronRight: IconComponent = makeIcon('ChevronRight', (
      <>
        <path d="M8.91003 19.9201L15.43 13.4001C16.2 12.6301 16.2 11.3701 15.43 10.6001L8.91003 4.08008" stroke="currentColor"/>
      </>
    ));

export const CircleDollarSign: IconComponent = makeIcon('CircleDollarSign', (
      <>
        <g>
        <g opacity="0.36">
        <path d="M8.67188 14.3298C8.67188 15.6198 9.66188 16.6598 10.8919 16.6598H13.4019C14.4719 16.6598 15.3419 15.7498 15.3419 14.6298C15.3419 13.4098 14.8119 12.9798 14.0219 12.6998L9.99187 11.2998C9.20187 11.0198 8.67188 10.5898 8.67188 9.36984C8.67188 8.24984 9.54187 7.33984 10.6119 7.33984H13.1219C14.3519 7.33984 15.3419 8.37984 15.3419 9.66984" stroke="currentColor"/>
        <path d="M12 6V18" stroke="currentColor"/>
        </g>
        <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const ClipboardCheck: IconComponent = makeIcon('ClipboardCheck', (
      <>
        <g>
        <path opacity="0.36" d="M9.31006 14.6992L10.8101 16.1992L14.8101 12.1992" stroke="currentColor"/>
        <path d="M10 6H14C16 6 16 5 16 4C16 2 15 2 14 2H10C9 2 8 2 8 4C8 6 9 6 10 6Z" stroke="currentColor"/>
        <path d="M16 4.01953C19.33 4.19953 21 5.42953 21 9.99953V15.9995C21 19.9995 20 21.9995 15 21.9995H9C4 21.9995 3 19.9995 3 15.9995V9.99953C3 5.43953 4.67 4.19953 8 4.01953" stroke="currentColor"/>
        </g>
      </>
    ));

export const Clock: IconComponent = makeIcon('Clock', (
      <>
        <g>
        <path d="M12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22Z" stroke="currentColor"/>
        <g opacity="0.36">
        <path d="M12 6.44V12" stroke="currentColor"/>
        <path d="M8.10938 8.11L11.9994 12" stroke="currentColor"/>
        </g>
        </g>
      </>
    ));

export const Clock3: IconComponent = makeIcon('Clock3', (
      <>
        <g>
        <path d="M20.75 13.25C20.75 18.08 16.83 22 12 22C7.17 22 3.25 18.08 3.25 13.25C3.25 8.42 7.17 4.5 12 4.5C16.83 4.5 20.75 8.42 20.75 13.25Z" stroke="currentColor"/>
        <path opacity="0.36" d="M12 8V13" stroke="currentColor"/>
        <path opacity="0.36" d="M9 2H15" stroke="currentColor"/>
        </g>
      </>
    ));

export const Code: IconComponent = makeIcon('Code', (
      <>
        <g>
        <path opacity="0.36" d="M9.00002 13C8.34002 13.33 7.79002 13.82 7.38002 14.43C7.15002 14.78 7.15002 15.22 7.38002 15.57C7.79002 16.18 8.34002 16.67 9.00002 17" stroke="currentColor"/>
        <path opacity="0.36" d="M15.21 13C15.87 13.33 16.42 13.82 16.83 14.43C17.06 14.78 17.06 15.22 16.83 15.57C16.42 16.18 15.87 16.67 15.21 17" stroke="currentColor"/>
        <path d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z" stroke="currentColor"/>
        <path opacity="0.36" d="M2.22998 8.01L21.45 8" stroke="currentColor"/>
        </g>
      </>
    ));

export const Compass: IconComponent = makeIcon('Compass', (
      <>
        <g>
        <path d="M17.8001 2.10049L7.87009 4.59049C6.42009 4.95049 4.95009 6.42049 4.59009 7.87049L2.10009 17.8005C1.35009 20.8005 3.19009 22.6505 6.20009 21.9005L16.1301 19.4205C17.5701 19.0605 19.0501 17.5805 19.4101 16.1405L21.9001 6.20049C22.6501 3.20049 20.8001 1.35049 17.8001 2.10049Z" stroke="currentColor"/>
        <path opacity="0.36" d="M12 15.5C13.933 15.5 15.5 13.933 15.5 12C15.5 10.067 13.933 8.5 12 8.5C10.067 8.5 8.5 10.067 8.5 12C8.5 13.933 10.067 15.5 12 15.5Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const Copy: IconComponent = makeIcon('Copy', (
      <>
        <g>
        <path d="M16 12.9V17.1C16 20.6 14.6 22 11.1 22H6.9C3.4 22 2 20.6 2 17.1V12.9C2 9.4 3.4 8 6.9 8H11.1C14.6 8 16 9.4 16 12.9Z" stroke="currentColor"/>
        <path opacity="0.36" d="M22 6.9V11.1C22 14.6 20.6 16 17.1 16H16V12.9C16 9.4 14.6 8 11.1 8H8V6.9C8 3.4 9.4 2 12.9 2H17.1C20.6 2 22 3.4 22 6.9Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const CreditCard: IconComponent = makeIcon('CreditCard', (
      <>
        <g>
        <g opacity="0.36">
        <path d="M2 8.50488H22" stroke="currentColor"/>
        <path d="M6 16.5049H8" stroke="currentColor"/>
        <path d="M10.5 16.5049H14.5" stroke="currentColor"/>
        </g>
        <path d="M6.44 3.50488H17.55C21.11 3.50488 22 4.38488 22 7.89488V16.1049C22 19.6149 21.11 20.4949 17.56 20.4949H6.44C2.89 20.5049 2 19.6249 2 16.1149V7.89488C2 4.38488 2.89 3.50488 6.44 3.50488Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const Database: IconComponent = makeIcon('Database', (
      <>
        <g>
        <path d="M20 14C21.1046 14 22 13.1046 22 12C22 10.8954 21.1046 10 20 10C18.8954 10 18 10.8954 18 12C18 13.1046 18.8954 14 20 14Z" stroke="currentColor"/>
        <path d="M20 6C21.1046 6 22 5.10457 22 4C22 2.89543 21.1046 2 20 2C18.8954 2 18 2.89543 18 4C18 5.10457 18.8954 6 20 6Z" stroke="currentColor"/>
        <path d="M20 22C21.1046 22 22 21.1046 22 20C22 18.8954 21.1046 18 20 18C18.8954 18 18 18.8954 18 20C18 21.1046 18.8954 22 20 22Z" stroke="currentColor"/>
        <path d="M4 14C5.10457 14 6 13.1046 6 12C6 10.8954 5.10457 10 4 10C2.89543 10 2 10.8954 2 12C2 13.1046 2.89543 14 4 14Z" stroke="currentColor"/>
        <g opacity="0.36">
        <path d="M6 12H18" stroke="currentColor"/>
        <path d="M18 4H14C12 4 11 5 11 7V17C11 19 12 20 14 20H18" stroke="currentColor"/>
        </g>
        </g>
      </>
    ));

export const DollarSign: IconComponent = makeIcon('DollarSign', (
      <>
        <g>
        <path d="M17 20.5H7C4 20.5 2 19 2 15.5V8.5C2 5 4 3.5 7 3.5H17C20 3.5 22 5 22 8.5V15.5C22 19 20 20.5 17 20.5Z" stroke="currentColor"/>
        <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="currentColor"/>
        <path opacity="0.36" d="M8.5 6H7C5.62 6 4.5 7.12 4.5 8.5V10" stroke="currentColor"/>
        <path opacity="0.36" d="M15.5 6H17C18.38 6 19.5 7.12 19.5 8.5V10" stroke="currentColor"/>
        <path opacity="0.36" d="M8.5 18H7C5.62 18 4.5 16.88 4.5 15.5V14" stroke="currentColor"/>
        <path opacity="0.36" d="M15.5 18H17C18.38 18 19.5 16.88 19.5 15.5V14" stroke="currentColor"/>
        </g>
      </>
    ));

export const Download: IconComponent = makeIcon('Download', (
      <>
        <path d="M18.07 14.4297L12 20.4997L5.92999 14.4297" stroke="currentColor"/>
        <path opacity="0.36" d="M12 3.5V20.33" stroke="currentColor"/>
      </>
    ));

export const Edit3: IconComponent = makeIcon('Edit3', (
      <>
        <g>
        <path opacity="0.36" d="M11 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22H15C20 22 22 20 22 15V13" stroke="currentColor"/>
        <path d="M16.0399 3.01928L8.15988 10.8993C7.85988 11.1993 7.55988 11.7893 7.49988 12.2193L7.06988 15.2293C6.90988 16.3193 7.67988 17.0793 8.76988 16.9293L11.7799 16.4993C12.1999 16.4393 12.7899 16.1393 13.0999 15.8393L20.9799 7.95928C22.3399 6.59928 22.9799 5.01928 20.9799 3.01928C18.9799 1.01928 17.3999 1.65928 16.0399 3.01928Z" stroke="currentColor"/>
        <path opacity="0.36" d="M14.9102 4.15039C15.5802 6.54039 17.4502 8.41039 19.8502 9.09039" stroke="currentColor"/>
        </g>
      </>
    ));

export const ExternalLink: IconComponent = makeIcon('ExternalLink', (
      <>
        <g opacity="0.36">
        <path d="M13 10.9998L21.2 2.7998" stroke="currentColor"/>
        <path d="M21.9992 6.8V2H17.1992" stroke="currentColor"/>
        </g>
        <path d="M11 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22H15C20 22 22 20 22 15V13" stroke="currentColor"/>
      </>
    ));

export const Eye: IconComponent = makeIcon('Eye', (
      <>
        <g>
        <path opacity="0.36" d="M15.5799 11.9999C15.5799 13.9799 13.9799 15.5799 11.9999 15.5799C10.0199 15.5799 8.41992 13.9799 8.41992 11.9999C8.41992 10.0199 10.0199 8.41992 11.9999 8.41992C13.9799 8.41992 15.5799 10.0199 15.5799 11.9999Z" stroke="currentColor"/>
        <path d="M11.9998 20.2707C15.5298 20.2707 18.8198 18.1907 21.1098 14.5907C22.0098 13.1807 22.0098 10.8107 21.1098 9.4007C18.8198 5.8007 15.5298 3.7207 11.9998 3.7207C8.46984 3.7207 5.17984 5.8007 2.88984 9.4007C1.98984 10.8107 1.98984 13.1807 2.88984 14.5907C5.17984 18.1907 8.46984 20.2707 11.9998 20.2707Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const FileSpreadsheet: IconComponent = makeIcon('FileSpreadsheet', (
      <>
        <g>
        <path d="M21 7V17C21 20 19.5 22 16 22H8C4.5 22 3 20 3 17V7C3 4 4.5 2 8 2H16C19.5 2 21 4 21 7Z" stroke="currentColor"/>
        <path opacity="0.36" d="M14.5 4.5V6.5C14.5 7.6 15.4 8.5 16.5 8.5H18.5" stroke="currentColor"/>
        <path opacity="0.36" d="M8 13H12" stroke="currentColor"/>
        <path opacity="0.36" d="M8 17H16" stroke="currentColor"/>
        </g>
      </>
    ));

export const FileText: IconComponent = makeIcon('FileText', (
      <>
        <g>
        <path d="M22 10V15C22 20 20 22 15 22H9C4 22 2 20 2 15V9C2 4 4 2 9 2H14" stroke="currentColor"/>
        <path d="M22 10H18C15 10 14 9 14 6V2L22 10Z" stroke="currentColor"/>
        <path opacity="0.36" d="M7 13H13" stroke="currentColor"/>
        <path opacity="0.36" d="M7 17H11" stroke="currentColor"/>
        </g>
      </>
    ));

export const Filter: IconComponent = makeIcon('Filter', (
      <>
        <g>
        <path d="M5.3999 2.09961H18.5999C19.6999 2.09961 20.5999 2.99961 20.5999 4.09961V6.29961C20.5999 7.09961 20.0999 8.09961 19.5999 8.59961L15.2999 12.3996C14.6999 12.8996 14.2999 13.8996 14.2999 14.6996V18.9996C14.2999 19.5996 13.8999 20.3996 13.3999 20.6996L11.9999 21.5996C10.6999 22.3996 8.8999 21.4996 8.8999 19.8996V14.5996C8.8999 13.8996 8.4999 12.9996 8.0999 12.4996L4.2999 8.49961C3.7999 7.99961 3.3999 7.09961 3.3999 6.49961V4.19961C3.3999 2.99961 4.2999 2.09961 5.3999 2.09961Z" stroke="currentColor"/>
        <path opacity="0.36" d="M10.93 2.09961L6 9.99961" stroke="currentColor"/>
        </g>
      </>
    ));

export const Globe2: IconComponent = makeIcon('Globe2', (
      <>
        <path d="M 12.0,22.0 C 17.5228,22.0 22.0,17.5228 22.0,12.0 C 22.0,6.47715 17.5228,2.0 12.0,2.0 C 6.47715,2.0 2.0,6.47715 2.0,12.0 C 2.0,17.5228 6.47715,22.0 12.0,22.0 Z" stroke="currentColor"/>
        <g opacity="0.36">
        <path d="M 8.41038,3.0 L 9.01035,3.0 C 7.06035,8.84 7.06035,15.16 9.01035,21.0 L 8.28037,21.0" stroke="currentColor"/>
        <path d="M 15.0,3.0 C 16.95,8.84 16.95,15.16 15.0,21.0" stroke="currentColor"/>
        <path d="M 3.0,15.73 L 3.0,15.0 C 8.84,16.95 15.16,16.95 21.0,15.0 L 21.0,15.73" stroke="currentColor"/>
        <path d="M 3.0,8.99961 C 8.84,7.04961 15.16,7.04961 21.0,8.99961" stroke="currentColor"/>
        </g>
      </>
    ));

export const GripVertical: IconComponent = makeIcon('GripVertical', (
      <>
        <g transform="rotate(90 12 12)">
        <g>
        <path d="M5 10C3.9 10 3 10.9 3 12C3 13.1 3.9 14 5 14C6.1 14 7 13.1 7 12C7 10.9 6.1 10 5 10Z" stroke="currentColor"/>
        <path d="M19 10C17.9 10 17 10.9 17 12C17 13.1 17.9 14 19 14C20.1 14 21 13.1 21 12C21 10.9 20.1 10 19 10Z" stroke="currentColor"/>
        <path opacity="0.36" d="M12 10C10.9 10 10 10.9 10 12C10 13.1 10.9 14 12 14C13.1 14 14 13.1 14 12C14 10.9 13.1 10 12 10Z" stroke="currentColor"/>
        </g>
        </g>
      </>
    ));

export const Handshake: IconComponent = makeIcon('Handshake', (
      <>
        <g>
        <path opacity="0.36" d="M10.4399 14.3003L11.0899 14.9503C11.2799 15.1403 11.5899 15.1403 11.7799 14.9603L13.5599 13.3203" stroke="currentColor"/>
        <path d="M7.99983 22H15.9998C20.0198 22 20.7398 20.39 20.9498 18.43L21.6998 10.43C21.9698 7.99 21.2698 6 16.9998 6H6.99983C2.72983 6 2.02983 7.99 2.29983 10.43L3.04983 18.43C3.25983 20.39 3.97983 22 7.99983 22Z" stroke="currentColor"/>
        <path opacity="0.36" d="M8 6V5.2C8 3.43 8 2 11.2 2H12.8C16 2 16 3.43 16 5.2V6" stroke="currentColor"/>
        <g opacity="0.36">
        <path d="M12 18.1992C14.2091 18.1992 16 16.4084 16 14.1992C16 11.9901 14.2091 10.1992 12 10.1992C9.79086 10.1992 8 11.9901 8 14.1992C8 16.4084 9.79086 18.1992 12 18.1992Z" stroke="currentColor"/>
        <path d="M21.6498 11C19.9198 12.26 17.9998 13.14 16.0098 13.64" stroke="currentColor"/>
        <path d="M2.61914 11.2695C4.28914 12.4095 6.10914 13.2195 7.99914 13.6795" stroke="currentColor"/>
        </g>
        </g>
      </>
    ));

export const Hash: IconComponent = makeIcon('Hash', (
      <>
        <g>
        <path d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z" stroke="currentColor"/>
        <g opacity="0.36">
        <path d="M10 17H14C15.65 17 17 15.65 17 14V10C17 8.35 15.65 7 14 7H10C8.35 7 7 8.35 7 10V14C7 15.65 8.35 17 10 17Z" stroke="currentColor"/>
        <path d="M12 7V17" stroke="currentColor"/>
        <path d="M7 12H17" stroke="currentColor"/>
        </g>
        </g>
      </>
    ));

export const Headphones: IconComponent = makeIcon('Headphones', (
      <>
        <g>
        <path d="M5.46005 18.4908V15.5708C5.46005 14.6008 6.22005 13.7308 7.30005 13.7308C8.27005 13.7308 9.14005 14.4908 9.14005 15.5708V18.3808C9.14005 20.3308 7.52005 21.9508 5.57005 21.9508C3.62005 21.9508 2.00005 20.3208 2.00005 18.3808V12.2208C1.89005 6.60078 6.33005 2.05078 11.95 2.05078C17.57 2.05078 22 6.60078 22 12.1108V18.2708C22 20.2208 20.38 21.8408 18.43 21.8408C16.48 21.8408 14.86 20.2208 14.86 18.2708V15.4608C14.86 14.4908 15.62 13.6208 16.7 13.6208C17.67 13.6208 18.54 14.3808 18.54 15.4608V18.4908" stroke="currentColor"/>
        </g>
      </>
    ));

export const Heart: IconComponent = makeIcon('Heart', (
      <>
        <g>
        <path d="M12.62 20.8096C12.28 20.9296 11.72 20.9296 11.38 20.8096C8.48 19.8196 2 15.6896 2 8.68961C2 5.59961 4.49 3.09961 7.56 3.09961C9.38 3.09961 10.99 3.97961 12 5.33961C13.01 3.97961 14.63 3.09961 16.44 3.09961C19.51 3.09961 22 5.59961 22 8.68961C22 15.6896 15.52 19.8196 12.62 20.8096Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const HelpCircle: IconComponent = makeIcon('HelpCircle', (
      <>
        <g>
        <path d="M17 18.4297H13L8.54999 21.3897C7.88999 21.8297 7 21.3598 7 20.5598V18.4297C4 18.4297 2 16.4297 2 13.4297V7.42969C2 4.42969 4 2.42969 7 2.42969H17C20 2.42969 22 4.42969 22 7.42969V13.4297C22 16.4297 20 18.4297 17 18.4297Z" stroke="currentColor"/>
        <path opacity="0.36" d="M11.9998 11.3594V11.1494C11.9998 10.4694 12.4198 10.1094 12.8398 9.8194C13.2498 9.5394 13.6598 9.17941 13.6598 8.51941C13.6598 7.59941 12.9198 6.85938 11.9998 6.85938C11.0798 6.85938 10.3398 7.59941 10.3398 8.51941" stroke="currentColor"/>
        <path opacity="0.36" d="M11.9955 13.75H12.0045" stroke="currentColor"/>
        </g>
      </>
    ));

export const History = Clock;
export const Image: IconComponent = makeIcon('Image', (
      <>
        <g>
        <path d="M21.6799 16.9596L18.5499 9.64964C17.4899 7.16964 15.5399 7.06964 14.2299 9.42964L12.3399 12.8396C11.3799 14.5696 9.58993 14.7196 8.34993 13.1696L8.12993 12.8896C6.83993 11.2696 5.01993 11.4696 4.08993 13.3196L2.36993 16.7696C1.15993 19.1696 2.90993 21.9996 5.58993 21.9996H18.3499C20.9499 21.9996 22.6999 19.3496 21.6799 16.9596Z" stroke="currentColor"/>
        <path opacity="0.36" d="M6.97021 8C8.62707 8 9.97021 6.65685 9.97021 5C9.97021 3.34315 8.62707 2 6.97021 2C5.31336 2 3.97021 3.34315 3.97021 5C3.97021 6.65685 5.31336 8 6.97021 8Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const Images: IconComponent = makeIcon('Images', (
      <>
        <g>
        <path d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z" stroke="currentColor"/>
        <path opacity="0.36" d="M9 10C10.1046 10 11 9.10457 11 8C11 6.89543 10.1046 6 9 6C7.89543 6 7 6.89543 7 8C7 9.10457 7.89543 10 9 10Z" stroke="currentColor"/>
        <path opacity="0.36" d="M2.66992 18.9496L7.59992 15.6396C8.38992 15.1096 9.52992 15.1696 10.2399 15.7796L10.5699 16.0696C11.3499 16.7396 12.6099 16.7396 13.3899 16.0696L17.5499 12.4996C18.3299 11.8296 19.5899 11.8296 20.3699 12.4996L21.9999 13.8996" stroke="currentColor"/>
        </g>
      </>
    ));

export const Inbox: IconComponent = makeIcon('Inbox', (
      <>
        <g>
        <g opacity="0.36">
        <path d="M12 2V9L14 7" stroke="currentColor"/>
        <path d="M12 9L10 7" stroke="currentColor"/>
        </g>
        <path opacity="0.36" d="M1.97998 13H6.38998C6.76998 13 7.10998 13.21 7.27998 13.55L8.44998 15.89C8.78998 16.57 9.47998 17 10.24 17H13.77C14.53 17 15.22 16.57 15.56 15.89L16.73 13.55C16.9 13.21 17.25 13 17.62 13H21.98" stroke="currentColor"/>
        <path d="M7 4.13086C3.46 4.65086 2 6.73086 2 11.0009V15.0009C2 20.0009 4 22.0009 9 22.0009H15C20 22.0009 22 20.0009 22 15.0009V11.0009C22 6.73086 20.54 4.65086 17 4.13086" stroke="currentColor"/>
        </g>
      </>
    ));

export const Info: IconComponent = makeIcon('Info', (
      <>
        <g>
        <path d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z" stroke="currentColor"/>
        <path opacity="0.36" d="M12 8V13" stroke="currentColor"/>
        <path opacity="0.36" d="M11.9946 16H12.0036" stroke="currentColor"/>
        </g>
      </>
    ));

export const Key: IconComponent = makeIcon('Key', (
      <>
        <g>
        <path d="M19.7901 14.9303C17.7301 16.9803 14.7801 17.6103 12.1901 16.8003L7.48015 21.5003C7.14015 21.8503 6.47015 22.0603 5.99015 21.9903L3.81015 21.6903C3.09015 21.5903 2.42015 20.9103 2.31015 20.1903L2.01015 18.0103C1.94015 17.5303 2.17015 16.8603 2.50015 16.5203L7.20015 11.8203C6.40015 9.22031 7.02015 6.27031 9.08015 4.22031C12.0301 1.27031 16.8201 1.27031 19.7801 4.22031C22.7401 7.17031 22.7401 11.9803 19.7901 14.9303Z" stroke="currentColor"/>
        <path opacity="0.36" d="M6.89014 17.4902L9.19014 19.7902" stroke="currentColor"/>
        <path opacity="0.36" d="M14.5 11C15.3284 11 16 10.3284 16 9.5C16 8.67157 15.3284 8 14.5 8C13.6716 8 13 8.67157 13 9.5C13 10.3284 13.6716 11 14.5 11Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const KeyRound: IconComponent = makeIcon('KeyRound', (
      <>
        <g>
        <path d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z" stroke="currentColor"/>
        <g opacity="0.36">
        <path d="M16.2792 13.6106C15.1492 14.7406 13.5292 15.0906 12.0992 14.6406L9.50922 17.2206C9.32922 17.4106 8.95922 17.5306 8.68922 17.4906L7.48922 17.3306C7.08922 17.2806 6.72922 16.9006 6.66922 16.5106L6.50922 15.3106C6.46922 15.0506 6.59922 14.6806 6.77922 14.4906L9.35922 11.9106C8.91922 10.4806 9.25922 8.86063 10.3892 7.73063C12.0092 6.11063 14.6492 6.11063 16.2792 7.73063C17.8992 9.34063 17.8992 11.9806 16.2792 13.6106Z" stroke="currentColor"/>
        <path d="M10.4496 16.2819L9.59961 15.4219" stroke="currentColor"/>
        <path d="M13.3949 10.7012H13.4039" stroke="currentColor"/>
        </g>
        </g>
      </>
    ));

export const Landmark: IconComponent = makeIcon('Landmark', (
      <>
        <g>
        <path d="M12.37 2.14984L21.37 5.74982C21.72 5.88982 22 6.30981 22 6.67981V9.99982C22 10.5498 21.55 10.9998 21 10.9998H3C2.45 10.9998 2 10.5498 2 9.99982V6.67981C2 6.30981 2.28 5.88982 2.63 5.74982L11.63 2.14984C11.83 2.06984 12.17 2.06984 12.37 2.14984Z" stroke="currentColor"/>
        <path d="M22 22H2V19C2 18.45 2.45 18 3 18H21C21.55 18 22 18.45 22 19V22Z" stroke="currentColor"/>
        <path opacity="0.36" d="M4 18V11" stroke="currentColor"/>
        <path opacity="0.36" d="M8 18V11" stroke="currentColor"/>
        <path opacity="0.36" d="M12 18V11" stroke="currentColor"/>
        <path opacity="0.36" d="M16 18V11" stroke="currentColor"/>
        <path opacity="0.36" d="M20 18V11" stroke="currentColor"/>
        <path d="M1 22H23" stroke="currentColor"/>
        <path opacity="0.36" d="M12 8.5C12.8284 8.5 13.5 7.82843 13.5 7C13.5 6.17157 12.8284 5.5 12 5.5C11.1716 5.5 10.5 6.17157 10.5 7C10.5 7.82843 11.1716 8.5 12 8.5Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const Layers: IconComponent = makeIcon('Layers', (
      <>
        <g>
        <path d="M13.01 2.92031L18.91 5.54031C20.61 6.29031 20.61 7.53031 18.91 8.28031L13.01 10.9003C12.34 11.2003 11.24 11.2003 10.57 10.9003L4.67002 8.28031C2.97002 7.53031 2.97002 6.29031 4.67002 5.54031L10.57 2.92031C11.24 2.62031 12.34 2.62031 13.01 2.92031Z" stroke="currentColor"/>
        <path opacity="0.36" d="M3 11C3 11.84 3.63 12.81 4.4 13.15L11.19 16.17C11.71 16.4 12.3 16.4 12.81 16.17L19.6 13.15C20.37 12.81 21 11.84 21 11" stroke="currentColor"/>
        <path opacity="0.36" d="M3 16C3 16.93 3.55 17.77 4.4 18.15L11.19 21.17C11.71 21.4 12.3 21.4 12.81 21.17L19.6 18.15C20.45 17.77 21 16.93 21 16" stroke="currentColor"/>
        </g>
      </>
    ));

export const Layout: IconComponent = makeIcon('Layout', (
      <>
        <g>
        <path d="M2 9V6.5C2 4.01 4.01 2 6.5 2H9" stroke="currentColor"/>
        <path d="M15 2H17.5C19.99 2 22 4.01 22 6.5V9" stroke="currentColor"/>
        <path d="M22 16V17.5C22 19.99 19.99 22 17.5 22H16" stroke="currentColor"/>
        <path d="M9 22H6.5C4.01 22 2 19.99 2 17.5V15" stroke="currentColor"/>
        <g opacity="0.36">
        <path d="M18 12V10M6 12H12H18H6ZM6 12V10V12ZM6 12V14V12ZM18 12V14V12Z" stroke="currentColor"/>
        <path d="M12 6H14M12 18V6V18ZM12 18H14H12ZM12 18H10H12ZM12 6H10H12Z" stroke="currentColor"/>
        </g>
        </g>
      </>
    ));

export const LayoutDashboard: IconComponent = makeIcon('LayoutDashboard', (
      <>
        <g>
        <path d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z" stroke="currentColor"/>
        <g opacity="0.36">
        <path d="M12 2V22" stroke="currentColor"/>
        <path d="M2 9.5H12" stroke="currentColor"/>
        <path d="M12 14.5H22" stroke="currentColor"/>
        </g>
        </g>
      </>
    ));

export const LayoutGrid: IconComponent = makeIcon('LayoutGrid', (
      <>
        <g>
        <path d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z" stroke="currentColor"/>
        <g opacity="0.36">
        <path d="M2.0293 8.5H21.9993" stroke="currentColor"/>
        <path d="M2.0293 15.5H21.9993" stroke="currentColor"/>
        <path d="M8.50977 21.9898V2.00977" stroke="currentColor"/>
        <path d="M15.5098 21.9898V2.00977" stroke="currentColor"/>
        </g>
        </g>
      </>
    ));

export const Link: IconComponent = makeIcon('Link', (
      <>
        <g>
        <path d="M13.5 12C13.5 15.18 10.93 17.75 7.75 17.75C4.57 17.75 2 15.18 2 12C2 8.82 4.57 6.25 7.75 6.25" stroke="currentColor"/>
        <path opacity="0.36" d="M10 12C10 8.69 12.69 6 16 6C19.31 6 22 8.69 22 12C22 15.31 19.31 18 16 18" stroke="currentColor"/>
        </g>
      </>
    ));

export const List: IconComponent = makeIcon('List', (
      <>
        <g>
        <path d="M3 7H21" stroke="currentColor"/>
        <path opacity="0.36" d="M6 12H18" stroke="currentColor"/>
        <path d="M10 17H14" stroke="currentColor"/>
        </g>
      </>
    ));

export const Loader: IconComponent = makeIcon('Loader', (
      <>
        <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor"/>
        <g opacity="0.36">
        <path d="M8.00977 14.5099C8.18977 14.8099 8.40976 15.09 8.65976 15.34C10.4998 17.18 13.4898 17.18 15.3398 15.34C16.0898 14.59 16.5198 13.6399 16.6598 12.6699" stroke="currentColor"/>
        <path d="M7.33984 11.3303C7.47984 10.3503 7.90985 9.41027 8.65985 8.66027C10.4999 6.82027 13.4898 6.82027 15.3398 8.66027C15.5998 8.92027 15.8098 9.20029 15.9898 9.49029" stroke="currentColor"/>
        <path d="M7.81982 17.1807V14.5107H10.4898" stroke="currentColor"/>
        <path d="M16.1797 6.82031V9.4903H13.5098" stroke="currentColor"/>
        </g>
      </>
    ));

export const Loader2 = Loader;
export const Lock: IconComponent = makeIcon('Lock', (
      <>
        <g>
        <path opacity="0.36" d="M6 10V8C6 4.69 7 2 12 2C17 2 18 4.69 18 8V10" stroke="currentColor"/>
        <path d="M17 22H7C3 22 2 21 2 17V15C2 11 3 10 7 10H17C21 10 22 11 22 15V17C22 21 21 22 17 22Z" stroke="currentColor"/>
        <path opacity="0.36" d="M15.9965 16H16.0054" stroke="currentColor"/>
        <path opacity="0.36" d="M11.9955 16H12.0045" stroke="currentColor"/>
        <path opacity="0.36" d="M7.99451 16H8.00349" stroke="currentColor"/>
        </g>
      </>
    ));

export const LogOut: IconComponent = makeIcon('LogOut', (
      <>
        <g opacity="0.36">
        <path d="M17.4395 14.62L19.9995 12.06L17.4395 9.5" stroke="currentColor"/>
        <path d="M9.75977 12.0596H19.9298" stroke="currentColor"/>
        </g>
        <path d="M11.76 20C7.34001 20 3.76001 17 3.76001 12C3.76001 7 7.34001 4 11.76 4" stroke="currentColor"/>
      </>
    ));

export const Mail: IconComponent = makeIcon('Mail', (
      <>
        <g>
        <path d="M7 12C3 12 3 13.79 3 16V17C3 19.76 3 22 8 22H16C20 22 21 19.76 21 17V16C21 13.79 21 12 17 12C16 12 15.72 12.21 15.2 12.6L14.18 13.68C13 14.94 11 14.94 9.81 13.68L8.8 12.6C8.28 12.21 8 12 7 12Z" stroke="currentColor"/>
        <path opacity="0.36" d="M19 12V6C19 3.79 19 2 15 2H9C5 2 5 3.79 5 6V12" stroke="currentColor"/>
        </g>
      </>
    ));

export const MapPin: IconComponent = makeIcon('MapPin', (
      <>
        <path opacity="0.36" d="M 11.6229,12.4226 C 13.3461,12.4226 14.7429,11.0257 14.7429,9.30261 C 14.7429,7.57948 13.3461,6.18262 11.6229,6.18262 C 9.8998,6.18262 8.50293,7.57948 8.50293,9.30261 C 8.50293,11.0257 9.8998,12.4226 11.6229,12.4226 Z" stroke="currentColor"/>
        <path d="M 3.24286,7.5025 C 5.20286,-1.1675 18.0329,-1.1675 20.0029,7.5025 C 21.9729,16.1725 11.6229,22.4325 11.6229,22.4325 C 11.6229,22.4325 1.30286,16.0525 3.24286,7.5025 Z" stroke="currentColor"/>
      </>
    ));

export const Menu: IconComponent = makeIcon('Menu', (
      <>
        <g>
        <path d="M3 7H21" stroke="currentColor"/>
        <path opacity="0.36" d="M3 12H21" stroke="currentColor"/>
        <path d="M3 17H21" stroke="currentColor"/>
        </g>
      </>
    ));

export const MessageSquare: IconComponent = makeIcon('MessageSquare', (
      <>
        <g>
        <path opacity="0.36" d="M18.28 9.75982V12.8998C18.28 13.0998 18.27 13.2998 18.25 13.4898C18.07 15.6098 16.82 16.6698 14.52 16.6698H14.21C14.01 16.6698 13.82 16.7598 13.71 16.9198L12.77 18.1798C12.35 18.7398 11.68 18.7398 11.26 18.1798L10.32 16.9198C10.22 16.7898 9.99001 16.6698 9.82001 16.6698H9.51001C7.00001 16.6698 5.75 16.0498 5.75 12.9098V9.7698C5.75 7.4698 6.80999 6.21982 8.92999 6.03982C9.11999 6.01982 9.31999 6.00982 9.51999 6.00982H14.55C17.02 5.99982 18.28 7.25982 18.28 9.75982Z" stroke="currentColor"/>
        <path d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const Minus: IconComponent = makeIcon('Minus', (
      <>
        <g>
        <path d="M6 12H18" stroke="currentColor"/>
        </g>
      </>
    ));

export const Monitor: IconComponent = makeIcon('Monitor', (
      <>
        <g>
        <path d="M6.44 2H17.55C21.11 2 22 2.89 22 6.44V12.77C22 16.33 21.11 17.21 17.56 17.21H6.44C2.89 17.22 2 16.33 2 12.78V6.44C2 2.89 2.89 2 6.44 2Z" stroke="currentColor"/>
        <path opacity="0.36" d="M12 17.2207V22.0007" stroke="currentColor"/>
        <path opacity="0.36" d="M2 13H22" stroke="currentColor"/>
        <path d="M7.5 22H16.5" stroke="currentColor"/>
        </g>
      </>
    ));

export const Moon: IconComponent = makeIcon('Moon', (
      <>
        <g>
        <path d="M2.03009 12.42C2.39009 17.57 6.76009 21.76 11.9901 21.99C15.6801 22.15 18.9801 20.43 20.9601 17.72C21.7801 16.61 21.3401 15.87 19.9701 16.12C19.3001 16.24 18.6101 16.29 17.8901 16.26C13.0001 16.06 9.00009 11.97 8.98009 7.13996C8.97009 5.83996 9.24009 4.60996 9.73009 3.48996C10.2701 2.24996 9.62009 1.65996 8.37009 2.18996C4.41009 3.85996 1.70009 7.84996 2.03009 12.42Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const MoveDown: IconComponent = makeIcon('MoveDown', (
      <>
        <path d="M12.0001 6H14.6701C17.9801 6 19.3401 8.35 17.6801 11.22L16.3401 13.53L15.0001 15.84C13.3401 18.71 10.6301 18.71 8.97005 15.84L7.63005 13.53L6.29005 11.22C4.66005 8.35 6.01005 6 9.33005 6H12.0001Z" stroke="currentColor"/>
      </>
    ));

export const MoveUp: IconComponent = makeIcon('MoveUp', (
      <>
        <path d="M18.0701 9.57L12.0001 3.5L5.93005 9.57" stroke="currentColor"/>
        <path opacity="0.36" d="M12 20.4999V3.66992" stroke="currentColor"/>
      </>
    ));

export const Package: IconComponent = makeIcon('Package', (
      <>
        <g>
        <g opacity="0.36">
        <path d="M3.16992 7.43945L11.9999 12.5494L20.7699 7.46942" stroke="currentColor"/>
        <path d="M12 21.6091V12.5391" stroke="currentColor"/>
        <path d="M9.93011 2.48L4.59012 5.45003C3.38012 6.12003 2.39014 7.80001 2.39014 9.18001V14.83C2.39014 16.21 3.38012 17.89 4.59012 18.56L9.93011 21.53C11.0701 22.16 12.9401 22.16 14.0801 21.53L19.4201 18.56C20.6301 17.89 21.6201 16.21 21.6201 14.83V9.18001C21.6201 7.80001 20.6301 6.12003 19.4201 5.45003L14.0801 2.48C12.9301 1.84 11.0701 1.84 9.93011 2.48Z" stroke="currentColor"/>
        </g>
        <path d="M16.9998 13.2396V9.57965L7.50977 4.09961" stroke="currentColor"/>
        </g>
      </>
    ));

export const Palette: IconComponent = makeIcon('Palette', (
      <>
        <g>
        <path d="M10 4.5V18C10 19.08 9.55999 20.07 8.85999 20.79L8.82001 20.83C8.73001 20.92 8.63001 21.01 8.54001 21.08C8.24001 21.34 7.89999 21.54 7.54999 21.68C7.43999 21.73 7.33 21.77 7.22 21.81C6.83 21.94 6.41 22 6 22C5.73 22 5.46001 21.97 5.20001 21.92C5.07001 21.89 4.94 21.86 4.81 21.82C4.65 21.77 4.50001 21.72 4.35001 21.65C4.35001 21.64 4.35 21.64 4.34 21.65C4.06 21.51 3.79001 21.35 3.54001 21.16L3.53 21.15C3.4 21.05 3.28001 20.95 3.17001 20.83C3.06001 20.71 2.95 20.59 2.84 20.46C2.65 20.21 2.49001 19.94 2.35001 19.66C2.36001 19.65 2.36001 19.65 2.35001 19.65C2.35001 19.65 2.35 19.64 2.34 19.63C2.28 19.49 2.22999 19.34 2.17999 19.19C2.13999 19.06 2.10999 18.93 2.07999 18.8C2.02999 18.54 2 18.27 2 18V4.5C2 3 3 2 4.5 2H7.5C9 2 10 3 10 4.5Z" stroke="currentColor"/>
        <path opacity="0.36" d="M22 16.5V19.5C22 21 21 22 19.5 22H6C6.41 22 6.83 21.94 7.22 21.81C7.33 21.77 7.43999 21.73 7.54999 21.68C7.89999 21.54 8.24001 21.34 8.54001 21.08C8.63001 21.01 8.73001 20.92 8.82001 20.83L8.85999 20.79L15.66 14H19.5C21 14 22 15 22 16.5Z" stroke="currentColor"/>
        <path d="M4.81018 21.8195C4.21018 21.6395 3.6402 21.3095 3.1702 20.8295C2.6902 20.3595 2.36018 19.7895 2.18018 19.1895C2.57018 20.4395 3.56018 21.4295 4.81018 21.8195Z" stroke="currentColor"/>
        <path d="M18.3699 11.2909L15.6599 14.0009L8.85986 20.7909C9.55986 20.0709 9.99988 19.0809 9.99988 18.0009V8.34093L12.7099 5.63094C13.7699 4.57094 15.1899 4.57094 16.2499 5.63094L18.3699 7.75093C19.4299 8.81093 19.4299 10.2309 18.3699 11.2909Z" stroke="currentColor"/>
        <path opacity="0.36" d="M6 19C6.55228 19 7 18.5523 7 18C7 17.4477 6.55228 17 6 17C5.44772 17 5 17.4477 5 18C5 18.5523 5.44772 19 6 19Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const PenLine: IconComponent = makeIcon('PenLine', (
      <>
        <g>
        <g opacity="0.36">
        <path d="M10.7498 22.4996H13.2698C14.2298 22.4996 14.8498 21.8196 14.6698 20.9896L14.2598 19.1797H9.75983L9.34984 20.9896C9.16984 21.7696 9.84983 22.4996 10.7498 22.4996Z" stroke="currentColor"/>
        <path d="M14.2601 19.1702L15.9901 17.6301C16.9601 16.7701 17.0001 16.1701 16.2301 15.2001L13.18 11.3302C12.54 10.5202 11.4901 10.5202 10.8501 11.3302L7.80006 15.2001C7.03006 16.1701 7.03005 16.8001 8.04005 17.6301L9.77006 19.1702" stroke="currentColor"/>
        <path d="M12.0098 11.1211V13.6511" stroke="currentColor"/>
        </g>
        <path d="M12.52 5H11.52C10.97 5 10.52 4.55 10.52 4V3C10.52 2.45 10.97 2 11.52 2H12.52C13.07 2 13.52 2.45 13.52 3V4C13.52 4.55 13.07 5 12.52 5Z" stroke="currentColor"/>
        <path d="M3.27002 14.17H4.27002C4.82002 14.17 5.27002 13.72 5.27002 13.17V12.17C5.27002 11.62 4.82002 11.1699 4.27002 11.1699H3.27002C2.72002 11.1699 2.27002 11.62 2.27002 12.17V13.17C2.27002 13.72 2.72002 14.17 3.27002 14.17Z" stroke="currentColor"/>
        <path d="M20.73 14.17H19.73C19.18 14.17 18.73 13.72 18.73 13.17V12.17C18.73 11.62 19.18 11.1699 19.73 11.1699H20.73C21.28 11.1699 21.73 11.62 21.73 12.17V13.17C21.73 13.72 21.28 14.17 20.73 14.17Z" stroke="currentColor"/>
        <path d="M10.52 3.56055C6.71 4.01055 3.75 7.24053 3.75 11.1705" stroke="currentColor"/>
        <path d="M20.25 11.1705C20.25 7.25053 17.31 4.03055 13.52 3.56055" stroke="currentColor"/>
        </g>
      </>
    ));

export const Pencil: IconComponent = makeIcon('Pencil', (
      <>
        <g>
        <path d="M13.2599 3.59924L5.04985 12.2892C4.73985 12.6192 4.43985 13.2692 4.37985 13.7192L4.00985 16.9592C3.87985 18.1292 4.71985 18.9292 5.87985 18.7292L9.09985 18.1792C9.54985 18.0992 10.1799 17.7692 10.4899 17.4292L18.6999 8.73924C20.1199 7.23924 20.7599 5.52924 18.5499 3.43924C16.3499 1.36924 14.6799 2.09924 13.2599 3.59924Z" stroke="currentColor"/>
        <path opacity="0.36" d="M11.8901 5.05078C12.3201 7.81078 14.5601 9.92078 17.3401 10.2008" stroke="currentColor"/>
        <path opacity="0.36" d="M3 22H21" stroke="currentColor"/>
        </g>
      </>
    ));

export const Phone: IconComponent = makeIcon('Phone', (
      <>
        <g>
        <path d="M21.97 18.33C21.97 18.69 21.89 19.06 21.72 19.42C21.55 19.78 21.33 20.12 21.04 20.44C20.55 20.98 20.01 21.37 19.4 21.62C18.8 21.87 18.15 22 17.45 22C16.43 22 15.34 21.76 14.19 21.27C13.04 20.78 11.89 20.12 10.75 19.29C9.6 18.45 8.51 17.52 7.47 16.49C6.44 15.45 5.51 14.36 4.68 13.22C3.86 12.08 3.2 10.94 2.72 9.81C2.24 8.67 2 7.58 2 6.54C2 5.86 2.12 5.21 2.36 4.61C2.6 4 2.98 3.44 3.51 2.94C4.15 2.31 4.85 2 5.59 2C5.87 2 6.15 2.06 6.4 2.18C6.66 2.3 6.89 2.48 7.07 2.74L9.39 6.01C9.57 6.26 9.7 6.49 9.79 6.71C9.88 6.92 9.93 7.13 9.93 7.32C9.93 7.56 9.86 7.8 9.72 8.03C9.59 8.26 9.4 8.5 9.16 8.74L8.4 9.53C8.29 9.64 8.24 9.77 8.24 9.93C8.24 10.01 8.25 10.08 8.27 10.16C8.3 10.24 8.33 10.3 8.35 10.36C8.53 10.69 8.84 11.12 9.28 11.64C9.73 12.16 10.21 12.69 10.73 13.22C11.27 13.75 11.79 14.24 12.32 14.69C12.84 15.13 13.27 15.43 13.61 15.61C13.66 15.63 13.72 15.66 13.79 15.69C13.87 15.72 13.95 15.73 14.04 15.73C14.21 15.73 14.34 15.67 14.45 15.56L15.21 14.81C15.46 14.56 15.7 14.37 15.93 14.25C16.16 14.11 16.39 14.04 16.64 14.04C16.83 14.04 17.03 14.08 17.25 14.17C17.47 14.26 17.7 14.39 17.95 14.56L21.26 16.91C21.52 17.09 21.7 17.3 21.81 17.55C21.91 17.8 21.97 18.05 21.97 18.33Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const PieChart: IconComponent = makeIcon('PieChart', (
      <>
        <g>
        <path opacity="0.36" d="M18.32 11.9992C20.92 11.9992 22 10.9992 21.04 7.7192C20.39 5.5092 18.49 3.6092 16.28 2.9592C13 1.9992 12 3.0792 12 5.6792V8.5592C12 10.9992 13 11.9992 15 11.9992H18.32Z" stroke="currentColor"/>
        <path d="M19.9999 14.6998C19.0699 19.3298 14.6299 22.6898 9.57993 21.8698C5.78993 21.2598 2.73993 18.2098 2.11993 14.4198C1.30993 9.38977 4.64993 4.94977 9.25993 4.00977" stroke="currentColor"/>
        </g>
      </>
    ));

export const Plus: IconComponent = makeIcon('Plus', (
      <>
        <g>
        <path opacity="0.36" d="M6 12H18" stroke="currentColor"/>
        <path d="M12 18V6" stroke="currentColor"/>
        </g>
      </>
    ));

export const Printer: IconComponent = makeIcon('Printer', (
      <>
        <g>
        <path opacity="0.36" d="M7.25 7H16.75V5C16.75 3 16 2 13.75 2H10.25C8 2 7.25 3 7.25 5V7Z" stroke="currentColor"/>
        <path d="M16 15V19C16 21 15 22 13 22H11C9 22 8 21 8 19V15H16Z" stroke="currentColor"/>
        <path d="M21 10V15C21 17 20 18 18 18H16V15H8V18H6C4 18 3 17 3 15V10C3 8 4 7 6 7H18C20 7 21 8 21 10Z" stroke="currentColor"/>
        <path d="M17 15H15.79H7" stroke="currentColor"/>
        <path opacity="0.36" d="M7 11H10" stroke="currentColor"/>
        </g>
      </>
    ));

export const Receipt: IconComponent = makeIcon('Receipt', (
      <>
        <g>
        <path d="M6.73 19.7C7.55 18.82 8.8 18.89 9.52 19.85L10.53 21.2C11.34 22.27 12.65 22.27 13.46 21.2L14.47 19.85C15.19 18.89 16.44 18.82 17.26 19.7C19.04 21.6 20.49 20.97 20.49 18.31V7.04C20.5 3.01 19.56 2 15.78 2H8.22C4.44 2 3.5 3.01 3.5 7.04V18.3C3.5 20.97 4.96 21.59 6.73 19.7Z" stroke="currentColor"/>
        <path opacity="0.36" d="M8 7H16" stroke="currentColor"/>
        <path opacity="0.36" d="M9 11H15" stroke="currentColor"/>
        </g>
      </>
    ));

export const ReceiptText: IconComponent = makeIcon('ReceiptText', (
      <>
        <g>
        <path d="M22 6V8.42C22 10 21 11 19.42 11H16V4.01C16 2.9 16.91 2 18.02 2C19.11 2.01 20.11 2.45 20.83 3.17C21.55 3.9 22 4.9 22 6Z" stroke="currentColor"/>
        <path d="M2 7V21C2 21.83 2.93998 22.3 3.59998 21.8L5.31 20.52C5.71 20.22 6.27 20.26 6.63 20.62L8.28998 22.29C8.67998 22.68 9.32002 22.68 9.71002 22.29L11.39 20.61C11.74 20.26 12.3 20.22 12.69 20.52L14.4 21.8C15.06 22.29 16 21.82 16 21V4C16 2.9 16.9 2 18 2H7H6C3 2 2 3.79 2 6V7Z" stroke="currentColor"/>
        <path opacity="0.36" d="M6 9H12" stroke="currentColor"/>
        <path opacity="0.36" d="M6.75 13H11.25" stroke="currentColor"/>
        </g>
      </>
    ));

export const RefreshCw: IconComponent = makeIcon('RefreshCw', (
      <>
        <path d="M14.55 21.67C18.84 20.54 22 16.64 22 12C22 6.48 17.56 2 12 2C5.33 2 2 7.56 2 7.56M2 7.56V3M2 7.56H4.01H6.44" stroke="currentColor"/>
        <path opacity="0.36" d="M2 12C2 17.52 6.48 22 12 22" stroke="currentColor" strokeDasharray="3 3"/>
      </>
    ));

export const RotateCcw: IconComponent = makeIcon('RotateCcw', (
      <>
        <path opacity="0.36" d="M9.10996 5.08039C9.97996 4.82039 10.94 4.65039 12 4.65039C16.79 4.65039 20.67 8.53039 20.67 13.3204C20.67 18.1104 16.79 21.9904 12 21.9904C7.20996 21.9904 3.32996 18.1104 3.32996 13.3204C3.32996 11.5404 3.86996 9.88039 4.78996 8.50039" stroke="currentColor"/>
        <path d="M7.87 5.32L10.76 2" stroke="currentColor"/>
        <path d="M7.87 5.32031L11.24 7.78031" stroke="currentColor"/>
      </>
    ));

export const Save: IconComponent = makeIcon('Save', (
      <>
        <g>
        <path d="M12.89 5.88086H5.10999C3.39999 5.88086 2 7.28084 2 8.99084V20.3509C2 21.8009 3.04 22.4208 4.31 21.7108L8.23999 19.5208C8.65999 19.2908 9.34 19.2908 9.75 19.5208L13.68 21.7108C14.95 22.4208 15.99 21.8009 15.99 20.3509V8.99084C16 7.28084 14.6 5.88086 12.89 5.88086Z" stroke="currentColor"/>
        <path d="M16 8.99084V20.3509C16 21.8009 14.96 22.4108 13.69 21.7108L9.76001 19.5208C9.34001 19.2908 8.65999 19.2908 8.23999 19.5208L4.31 21.7108C3.04 22.4108 2 21.8009 2 20.3509V8.99084C2 7.28084 3.39999 5.88086 5.10999 5.88086H12.89C14.6 5.88086 16 7.28084 16 8.99084Z" stroke="currentColor"/>
        <path opacity="0.36" d="M22 5.10999V16.47C22 17.92 20.96 18.53 19.69 17.83L16 15.77V8.98999C16 7.27999 14.6 5.88 12.89 5.88H8V5.10999C8 3.39999 9.39999 2 11.11 2H18.89C20.6 2 22 3.39999 22 5.10999Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const Scissors: IconComponent = makeIcon('Scissors', (
      <>
        <g>
        <path d="M5.5 10C7.433 10 9 8.433 9 6.5C9 4.567 7.433 3 5.5 3C3.567 3 2 4.567 2 6.5C2 8.433 3.567 10 5.5 10Z" stroke="currentColor"/>
        <path d="M5.5 21C7.433 21 9 19.433 9 17.5C9 15.567 7.433 14 5.5 14C3.567 14 2 15.567 2 17.5C2 19.433 3.567 21 5.5 21Z" stroke="currentColor"/>
        <g opacity="0.36">
        <path d="M21.9999 6L8.6499 15.98" stroke="currentColor"/>
        <path d="M21.9999 17.9705L8.6499 7.98047" stroke="currentColor"/>
        </g>
        </g>
      </>
    ));

export const Search: IconComponent = makeIcon('Search', (
      <>
        <path d="M11.5 21C16.7467 21 21 16.7467 21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21Z" stroke="currentColor"/>
        <path opacity="0.36" d="M22 22L20 20" stroke="currentColor"/>
      </>
    ));

export const SearchCheck: IconComponent = makeIcon('SearchCheck', (
      <>
        <g>
        <path d="M10.97 20.02C15.94 20.02 19.97 15.99 19.97 11.02C19.97 6.05002 15.94 2.02002 10.97 2.02002C5.99997 2.02002 1.96997 6.04002 1.96997 11.02C1.96997 16 5.99997 20.02 10.97 20.02Z" stroke="currentColor"/>
        <path opacity="0.36" d="M18.8699 20.48C19.1499 22.14 20.3299 22.48 21.4599 21.24C22.4899 20.1 22.0999 18.98 20.5699 18.75C19.4399 18.57 18.6799 19.34 18.8699 20.48Z" stroke="currentColor"/>
        <path opacity="0.36" d="M7.96997 9.52002H13.97" stroke="currentColor"/>
        <path opacity="0.36" d="M7.96997 12.52H10.97" stroke="currentColor"/>
        </g>
      </>
    ));

export const Send: IconComponent = makeIcon('Send', (
      <>
        <path opacity="0.36" d="M3.5 22H20.5" stroke="currentColor"/>
        <path d="M5 3.5L19 17.5" stroke="currentColor"/>
        <path d="M5 13.77V3.5H15.27" stroke="currentColor"/>
      </>
    ));

export const Server: IconComponent = makeIcon('Server', (
      <>
        <g>
        <path d="M16 22H9C6 22 4 20 4 17V7C4 4 6 2 9 2H16C19 2 21 4 21 7V17C21 20 19 22 16 22Z" stroke="currentColor"/>
        <path d="M4 15H21" stroke="currentColor"/>
        <path opacity="0.36" d="M7 12H8" stroke="currentColor"/>
        <path opacity="0.36" d="M7 9.5H8" stroke="currentColor"/>
        <path opacity="0.36" d="M7 7H8" stroke="currentColor"/>
        <path opacity="0.36" d="M16.4945 18.25H16.5035" stroke="currentColor"/>
        </g>
      </>
    ));

export const Settings2: IconComponent = makeIcon('Settings2', (
      <>
        <path opacity="0.36" d="M 12.0,15.4004 C 13.6569,15.4004 15.0,14.0572 15.0,12.4004 C 15.0,10.7435 13.6569,9.40039 12.0,9.40039 C 10.3431,9.40039 9.0,10.7435 9.0,12.4004 C 9.0,14.0572 10.3431,15.4004 12.0,15.4004 Z" stroke="currentColor"/>
        <path d="M 2.0,13.0946 L 2.0,11.696570000000001 C 2.0,10.550026859351274 2.929456859351273,9.62057 4.0760000000000005,9.62057 L 5.114626136774389,9.62057 C 6.036332091644492,9.62057 6.611886917853894,8.622203881273556 6.150012,7.824574 L 5.630018,6.926576000000001 C 5.056089760465477,5.935436849845341 5.396105120999681,4.6666304894135004 6.3887445084161625,4.0953009123269215 L 8.843841915746879,2.682230081954869 C 9.162122957283083,2.4990383054036336 9.568642249555067,2.608418376499223 9.752024,2.92659 L 10.25,3.79059 L 11.3,5.614596 C 11.61109744811587,6.155018487569556 12.3905681632759,6.155980044295245 12.702997995175371,5.616326741299385 L 13.76,3.79059 L 14.252,2.92659 C 14.432904212746156,2.6089045532262656 14.837633491924558,2.4988754101895143 15.154481342592263,2.68124266823873 L 17.611281206563675,4.095296302574523 C 18.60392176040059,4.666627733891517 18.943934169008244,5.935438046344105 18.37,6.926576000000001 L 17.849999999999998,7.824574 C 17.38812108955576,8.622201572732891 17.963673918727878,9.62057 18.885379876556577,9.62057 L 19.924,9.62057 C 21.070543140648727,9.62057 22.0,10.550026859351274 22.0,11.696570000000001 L 22.0,13.0946 C 22.0,14.241143140648727 21.070543140648727,15.1706 19.924,15.1706 L 18.886,15.1706 C 17.96350412638355,15.1706 17.387072273485636,16.16937893487899 17.84857629318773,16.968135892055688 L 18.37,17.8706 C 18.943907660199415,18.863901719575907 18.60200854321616,20.134446947412943 17.607114512942413,20.70558981664417 L 15.1228178802742,22.131760105768514 C 14.808544385810274,22.312176371108915 14.40737172541308,22.198813926391097 14.234,21.8806 L 13.76,21.0106 L 12.704,19.1806 C 12.391396354400362,18.638872091432443 11.609367792842505,18.639312468564782 11.29737446262064,19.181392101146777 L 9.743677355099312,21.880897108481218 C 9.560005325093943,22.20002209256372 9.151116551612562,22.30776914504908 8.83403,22.1206 L 7.97003,21.6106 L 5.94203,20.4466 C 5.195967017567165,20.018386335526717 4.93954705940117,19.065659647878526 5.369891686298119,18.32082381475881 L 6.1514326912031105,16.968141083007115 C 6.612934050941713,16.169379513133727 6.036498536880779,15.1706 5.114000000000001,15.1706 L 4.0760000000000005,15.1706 C 2.929456859351273,15.1706 2.0,14.241143140648727 2.0,13.0946 Z" stroke="currentColor"/>
      </>
    ));

export const Shield: IconComponent = makeIcon('Shield', (
      <>
        <g>
        <path d="M10.4902 2.23055L5.50016 4.11055C4.35016 4.54055 3.41016 5.90055 3.41016 7.12055V14.5505C3.41016 15.7305 4.19016 17.2805 5.14016 17.9905L9.44016 21.2005C10.8502 22.2605 13.1702 22.2605 14.5802 21.2005L18.8802 17.9905C19.8302 17.2805 20.6102 15.7305 20.6102 14.5505V7.12055C20.6102 5.89055 19.6702 4.53055 18.5202 4.10055L13.5302 2.23055C12.6802 1.92055 11.3202 1.92055 10.4902 2.23055Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const ShieldAlert: IconComponent = makeIcon('ShieldAlert', (
      <>
        <g>
        <path d="M10.4902 2.23055L5.50016 4.11055C4.35016 4.54055 3.41016 5.90055 3.41016 7.12055V14.5505C3.41016 15.7305 4.19016 17.2805 5.14016 17.9905L9.44016 21.2005C10.8502 22.2605 13.1702 22.2605 14.5802 21.2005L18.8802 17.9905C19.8302 17.2805 20.6102 15.7305 20.6102 14.5505V7.12055C20.6102 5.89055 19.6702 4.53055 18.5202 4.10055L13.5302 2.23055C12.6802 1.92055 11.3202 1.92055 10.4902 2.23055Z" stroke="currentColor"/>
        <g opacity="0.36">
        <path d="M14.1504 13.4414L9.90039 9.19141" stroke="currentColor"/>
        <path d="M14.0996 9.24219L9.84961 13.4922" stroke="currentColor"/>
        </g>
        </g>
      </>
    ));

export const ShieldCheck: IconComponent = makeIcon('ShieldCheck', (
      <>
        <g>
        <path d="M10.4902 2.23055L5.50016 4.11055C4.35016 4.54055 3.41016 5.90055 3.41016 7.12055V14.5505C3.41016 15.7305 4.19016 17.2805 5.14016 17.9905L9.44016 21.2005C10.8502 22.2605 13.1702 22.2605 14.5802 21.2005L18.8802 17.9905C19.8302 17.2805 20.6102 15.7305 20.6102 14.5505V7.12055C20.6102 5.89055 19.6702 4.53055 18.5202 4.10055L13.5302 2.23055C12.6802 1.92055 11.3202 1.92055 10.4902 2.23055Z" stroke="currentColor"/>
        <path opacity="0.36" d="M9.0498 11.8697L10.6598 13.4797L14.9598 9.17969" stroke="currentColor"/>
        </g>
      </>
    ));

export const ShoppingBag: IconComponent = makeIcon('ShoppingBag', (
      <>
        <g>
        <path d="M8.40002 6.5H15.6C19 6.5 19.34 8.09 19.57 10.03L20.47 17.53C20.76 19.99 20 22 16.5 22H7.51003C4.00003 22 3.24002 19.99 3.54002 17.53L4.44003 10.03C4.66003 8.09 5.00002 6.5 8.40002 6.5Z" stroke="currentColor"/>
        <path opacity="0.36" d="M8 8V4.5C8 3 9 2 10.5 2H13.5C15 2 16 3 16 4.5V8" stroke="currentColor"/>
        <path opacity="0.36" d="M20.41 17.0293H8" stroke="currentColor"/>
        </g>
      </>
    ));

export const Sliders: IconComponent = makeIcon('Sliders', (
      <>
        <g>
        <path d="M22 6.5H16" stroke="currentColor"/>
        <g opacity="0.36">
        <path d="M6 6.5H2" stroke="currentColor"/>
        <path d="M10 10C11.933 10 13.5 8.433 13.5 6.5C13.5 4.567 11.933 3 10 3C8.067 3 6.5 4.567 6.5 6.5C6.5 8.433 8.067 10 10 10Z" stroke="currentColor"/>
        </g>
        <path d="M8 17.5H2" stroke="currentColor"/>
        <g opacity="0.36">
        <path d="M22 17.5H18" stroke="currentColor"/>
        <path d="M14 21C15.933 21 17.5 19.433 17.5 17.5C17.5 15.567 15.933 14 14 14C12.067 14 10.5 15.567 10.5 17.5C10.5 19.433 12.067 21 14 21Z" stroke="currentColor"/>
        </g>
        </g>
      </>
    ));

export const Smartphone: IconComponent = makeIcon('Smartphone', (
      <>
        <path d="M20 7V17C20 21 19 22 15 22H9C5 22 4 21 4 17V7C4 3 5 2 9 2H15C19 2 20 3 20 7Z" stroke="currentColor"/>
        <path opacity="0.36" d="M14 5.5H10" stroke="currentColor"/>
        <path opacity="0.36" d="M12.0002 19.1C12.8562 19.1 13.5502 18.406 13.5502 17.55C13.5502 16.694 12.8562 16 12.0002 16C11.1442 16 10.4502 16.694 10.4502 17.55C10.4502 18.406 11.1442 19.1 12.0002 19.1Z" stroke="currentColor"/>
      </>
    ));

export const Sparkles: IconComponent = makeIcon('Sparkles', (
      <>
        <g>
        <path d="M17.2902 4.14097L17.2202 7.93095C17.2102 8.45095 17.5403 9.14097 17.9603 9.45097L20.4403 11.3309C22.0303 12.5309 21.7703 14.001 19.8703 14.601L16.6403 15.6109C16.1003 15.7809 15.5303 16.371 15.3903 16.921L14.6203 19.8609C14.0103 22.1809 12.4902 22.411 11.2302 20.371L9.47024 17.5209C9.15024 17.0009 8.39024 16.611 7.79024 16.641L4.45028 16.811C2.06028 16.931 1.38027 15.551 2.94027 13.731L4.92025 11.4309C5.29025 11.0009 5.46024 10.201 5.29024 9.66096L4.28029 6.43095C3.69029 4.53095 4.75028 3.48096 6.64028 4.10096L9.59029 5.07096C10.0903 5.23096 10.8403 5.12095 11.2603 4.81095L14.3403 2.59095C16.0003 1.39095 17.3302 2.09097 17.2902 4.14097Z" stroke="currentColor"/>
        <path opacity="0.36" d="M21.9099 22.0007L18.8799 18.9707" stroke="currentColor"/>
        </g>
      </>
    ));

export const Star: IconComponent = makeIcon('Star', (
      <>
        <g>
        <path opacity="0.36" d="M2 12H3.54" stroke="currentColor"/>
        <path opacity="0.36" d="M20.5391 12H21.9991" stroke="currentColor"/>
        <path d="M4.92969 19.07L6.01969 17.98" stroke="currentColor"/>
        <path d="M18.0391 5.95999L19.0691 4.92999" stroke="currentColor"/>
        <path opacity="0.36" d="M12 22V20.46" stroke="currentColor"/>
        <path opacity="0.36" d="M12 3.46V2" stroke="currentColor"/>
        <path d="M19.0705 19.07L17.9805 17.98" stroke="currentColor"/>
        <path d="M5.95969 5.95999L4.92969 4.92999" stroke="currentColor"/>
        <path d="M12.2807 7.53997L13.3607 10.46C13.3907 10.54 13.4607 10.61 13.5407 10.64L16.4607 11.72C16.7207 11.82 16.7207 12.19 16.4607 12.28L13.5407 13.36C13.4607 13.39 13.3907 13.46 13.3607 13.54L12.2807 16.46C12.1807 16.72 11.8107 16.72 11.7207 16.46L10.6407 13.54C10.6107 13.46 10.5407 13.39 10.4607 13.36L7.5407 12.28C7.2807 12.18 7.2807 11.81 7.5407 11.72L10.4607 10.64C10.5407 10.61 10.6107 10.54 10.6407 10.46L11.7207 7.53997C11.8207 7.27997 12.1907 7.27997 12.2807 7.53997Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const Store: IconComponent = makeIcon('Store', (
      <>
        <g>
        <path d="M12 12C13.83 12 15.18 10.51 15 8.68L14.34 2H9.66999L8.99999 8.68C8.81999 10.51 10.17 12 12 12Z" stroke="currentColor"/>
        <path d="M18.3098 12C20.3298 12 21.8098 10.36 21.6098 8.35L21.3298 5.6C20.9698 3 19.9698 2 17.3498 2H14.2998L14.9998 9.01C15.1698 10.66 16.6598 12 18.3098 12Z" stroke="currentColor"/>
        <path d="M5.63988 12C7.28988 12 8.77988 10.66 8.93988 9.01L9.15988 6.8L9.63988 2H6.58988C3.96988 2 2.96988 3 2.60988 5.6L2.33988 8.35C2.13988 10.36 3.61988 12 5.63988 12Z" stroke="currentColor"/>
        <g opacity="0.36">
        <path d="M3.00977 11.2188V15.7087C3.00977 20.1987 4.80977 21.9987 9.29977 21.9987H14.6898C19.1798 21.9987 20.9798 20.1987 20.9798 15.7087V11.2188" stroke="currentColor"/>
        <path d="M12 17C10.33 17 9.5 17.83 9.5 19.5V22H14.5V19.5C14.5 17.83 13.67 17 12 17Z" stroke="currentColor"/>
        </g>
        </g>
      </>
    ));

export const Sun: IconComponent = makeIcon('Sun', (
      <>
        <g>
        <path d="M12 18.5C15.5899 18.5 18.5 15.5899 18.5 12C18.5 8.41015 15.5899 5.5 12 5.5C8.41015 5.5 5.5 8.41015 5.5 12C5.5 15.5899 8.41015 18.5 12 18.5Z" stroke="currentColor"/>
        <path opacity="0.36" d="M19.14 19.14L19.01 19.01M19.01 4.99L19.14 4.86L19.01 4.99ZM4.86 19.14L4.99 19.01L4.86 19.14ZM12 2.08V2V2.08ZM12 22V21.92V22ZM2.08 12H2H2.08ZM22 12H21.92H22ZM4.99 4.99L4.86 4.86L4.99 4.99Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const Tag: IconComponent = makeIcon('Tag', (
      <>
        <g>
        <path d="M4.16989 15.2998L8.69989 19.8298C10.5599 21.6898 13.5799 21.6898 15.4499 19.8298L19.8399 15.4398C21.6999 13.5798 21.6999 10.5598 19.8399 8.6898L15.2999 4.1698C14.3499 3.2198 13.0399 2.7098 11.6999 2.7798L6.69989 3.0198C4.69989 3.1098 3.10989 4.6998 3.00989 6.6898L2.76989 11.6898C2.70989 13.0398 3.21989 14.3498 4.16989 15.2998Z" stroke="currentColor"/>
        <path opacity="0.36" d="M9.5 12C10.8807 12 12 10.8807 12 9.5C12 8.11929 10.8807 7 9.5 7C8.11929 7 7 8.11929 7 9.5C7 10.8807 8.11929 12 9.5 12Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const Target: IconComponent = makeIcon('Target', (
      <>
        <g>
        <path d="M6 4C7.67 2.75 9.75 2 12 2C17.52 2 22 6.48 22 12C22 17.52 17.52 22 12 22C6.48 22 2 17.52 2 12C2 10.19 2.47999 8.48999 3.32999 7.01999L12 12" stroke="currentColor"/>
        <path opacity="0.36" d="M6.82999 8.95999C6.29999 9.84999 6 10.89 6 12C6 15.31 8.69 18 12 18C15.31 18 18 15.31 18 12C18 8.69 15.31 6 12 6C11.09 6 10.22 6.20001 9.45001 6.57001" stroke="currentColor"/>
        </g>
      </>
    ));

export const Trash2: IconComponent = makeIcon('Trash2', (
      <>
        <g>
        <path d="M21 5.98047C17.67 5.65047 14.32 5.48047 10.98 5.48047C9 5.48047 7.02 5.58047 5.04 5.78047L3 5.98047" stroke="currentColor"/>
        <path opacity="0.36" d="M8.5 4.97L8.72 3.66C8.88 2.71 9 2 10.69 2H13.31C15 2 15.13 2.75 15.28 3.67L15.5 4.97" stroke="currentColor"/>
        <path d="M18.8499 9.14062L18.1999 19.2106C18.0899 20.7806 17.9999 22.0006 15.2099 22.0006H8.7899C5.9999 22.0006 5.9099 20.7806 5.7999 19.2106L5.1499 9.14062" stroke="currentColor"/>
        <path opacity="0.36" d="M10.3301 16.5H13.6601" stroke="currentColor"/>
        <path opacity="0.36" d="M9.5 12.5H14.5" stroke="currentColor"/>
        </g>
      </>
    ));

export const TrendingDown: IconComponent = makeIcon('TrendingDown', (
      <>
        <g>
        <g opacity="0.36">
        <path d="M16.5 14.5L12.3 10.3L10.7 12.7L7.5 9.5" stroke="currentColor"/>
        <path d="M14.5 14.5H16.5V12.5" stroke="currentColor"/>
        </g>
        <path d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const TrendingUp: IconComponent = makeIcon('TrendingUp', (
      <>
        <g>
        <g opacity="0.36">
        <path d="M16.5 9.5L12.3 13.7L10.7 11.3L7.5 14.5" stroke="currentColor"/>
        <path d="M14.5 9.5H16.5V11.5" stroke="currentColor"/>
        </g>
        <path d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const Trophy: IconComponent = makeIcon('Trophy', (
      <>
        <g>
        <path d="M4.25977 11.0195V15.9895C4.25977 17.8095 4.25977 17.8095 5.97977 18.9695L10.7098 21.6995C11.4198 22.1095 12.5798 22.1095 13.2898 21.6995L18.0198 18.9695C19.7398 17.8095 19.7398 17.8095 19.7398 15.9895V11.0195C19.7398 9.19945 19.7398 9.19945 18.0198 8.03945L13.2898 5.30945C12.5798 4.89945 11.4198 4.89945 10.7098 5.30945L5.97977 8.03945C4.25977 9.19945 4.25977 9.19945 4.25977 11.0195Z" stroke="currentColor"/>
        <path opacity="0.36" d="M17.5 7.63V5C17.5 3 16.5 2 14.5 2H9.5C7.5 2 6.5 3 6.5 5V7.56" stroke="currentColor"/>
        <path opacity="0.36" d="M12.6298 10.9909L13.1998 11.8809C13.2898 12.0209 13.4898 12.1609 13.6398 12.2009L14.6598 12.4609C15.2898 12.6209 15.4598 13.1609 15.0498 13.6609L14.3798 14.4709C14.2798 14.6009 14.1998 14.8309 14.2098 14.9909L14.2698 16.0409C14.3098 16.6909 13.8498 17.0209 13.2498 16.7809L12.2698 16.3909C12.1198 16.3309 11.8698 16.3309 11.7198 16.3909L10.7398 16.7809C10.1398 17.0209 9.67978 16.6809 9.71978 16.0409L9.77978 14.9909C9.78978 14.8309 9.70978 14.5909 9.60978 14.4709L8.93978 13.6609C8.52978 13.1609 8.69978 12.6209 9.32978 12.4609L10.3498 12.2009C10.5098 12.1609 10.7098 12.0109 10.7898 11.8809L11.3598 10.9909C11.7198 10.4509 12.2798 10.4509 12.6298 10.9909Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const Truck: IconComponent = makeIcon('Truck', (
      <>
        <g>
        <path opacity="0.36" d="M15 2V12C15 13.1 14.1 14 13 14H2V6C2 3.79 3.79 2 6 2H15Z" stroke="currentColor"/>
        <path d="M22 14V17C22 18.66 20.66 20 19 20H18C18 18.9 17.1 18 16 18C14.9 18 14 18.9 14 20H10C10 18.9 9.1 18 8 18C6.9 18 6 18.9 6 20H5C3.34 20 2 18.66 2 17V14H13C14.1 14 15 13.1 15 12V5H16.84C17.56 5 18.22 5.39001 18.58 6.01001L20.29 9H19C18.45 9 18 9.45 18 10V13C18 13.55 18.45 14 19 14H22Z" stroke="currentColor"/>
        <path d="M8 22C9.10457 22 10 21.1046 10 20C10 18.8954 9.10457 18 8 18C6.89543 18 6 18.8954 6 20C6 21.1046 6.89543 22 8 22Z" stroke="currentColor"/>
        <path d="M16 22C17.1046 22 18 21.1046 18 20C18 18.8954 17.1046 18 16 18C14.8954 18 14 18.8954 14 20C14 21.1046 14.8954 22 16 22Z" stroke="currentColor"/>
        <path d="M22 12V14H19C18.45 14 18 13.55 18 13V10C18 9.45 18.45 9 19 9H20.29L22 12Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const Type: IconComponent = makeIcon('Type', (
      <>
        <g>
        <path d="M2.66992 7.17027V5.35027C2.66992 4.20027 3.59992 3.28027 4.73992 3.28027H19.2599C20.4099 3.28027 21.3299 4.21027 21.3299 5.35027V7.17027" stroke="currentColor"/>
        <path opacity="0.36" d="M12 20.7204V4.11035" stroke="currentColor"/>
        <path d="M8.06006 20.7197H15.9401" stroke="currentColor"/>
        </g>
      </>
    ));

export const Upload: IconComponent = makeIcon('Upload', (
      <>
        <path d="M16.44 8.90039C20.04 9.21039 21.51 11.0604 21.51 15.1104V15.2404C21.51 19.7104 19.72 21.5004 15.25 21.5004H8.73998C4.26998 21.5004 2.47998 19.7104 2.47998 15.2404V15.1104C2.47998 11.0904 3.92998 9.24039 7.46998 8.91039" stroke="currentColor"/>
        <g opacity="0.36">
        <path d="M12 15.0001V3.62012" stroke="currentColor"/>
        <path d="M15.3504 5.85L12.0004 2.5L8.65039 5.85" stroke="currentColor"/>
        </g>
      </>
    ));

export const UploadCloud: IconComponent = makeIcon('UploadCloud', (
      <>
        <g>
        <g opacity="0.36">
        <path d="M5.53978 11.1211C0.859785 11.4511 0.859785 18.2611 5.53978 18.5911H7.45983" stroke="currentColor"/>
        <path d="M5.59003 11.1206C2.38003 2.19063 15.92 -1.37937 17.47 8.00063C21.8 8.55063 23.55 14.3206 20.27 17.1906C19.27 18.1006 17.98 18.6006 16.63 18.5906H16.54" stroke="currentColor"/>
        </g>
        <path d="M17 16.5293C17 17.2693 16.84 17.9693 16.54 18.5893C16.46 18.7693 16.37 18.9393 16.27 19.0993C15.41 20.5493 13.82 21.5293 12 21.5293C10.18 21.5293 8.58998 20.5493 7.72998 19.0993C7.62998 18.9393 7.54002 18.7693 7.46002 18.5893C7.16002 17.9693 7 17.2693 7 16.5293C7 13.7693 9.24 11.5293 12 11.5293C14.76 11.5293 17 13.7693 17 16.5293Z" stroke="currentColor"/>
        <path d="M10.4399 16.5308L11.4299 17.5208L13.5599 15.5508" stroke="currentColor"/>
        </g>
      </>
    ));

export const User: IconComponent = makeIcon('User', (
      <>
        <g>
        <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke="currentColor"/>
        <path opacity="0.36" d="M20.59 22C20.59 18.13 16.74 15 12 15C7.26003 15 3.41003 18.13 3.41003 22" stroke="currentColor"/>
        </g>
      </>
    ));

export const UserPlus: IconComponent = makeIcon('UserPlus', (
      <>
        <g>
        <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke="currentColor"/>
        <path opacity="0.36" d="M3.41003 22C3.41003 18.13 7.26003 15 12 15C12.96 15 13.89 15.13 14.76 15.37" stroke="currentColor"/>
        <path d="M22 18C22 18.32 21.96 18.63 21.88 18.93C21.79 19.33 21.63 19.72 21.42 20.06C20.73 21.22 19.46 22 18 22C16.97 22 16.04 21.61 15.34 20.97C15.04 20.71 14.78 20.4 14.58 20.06C14.21 19.46 14 18.75 14 18C14 16.92 14.43 15.93 15.13 15.21C15.86 14.46 16.88 14 18 14C19.18 14 20.25 14.51 20.97 15.33C21.61 16.04 22 16.98 22 18Z" stroke="currentColor"/>
        <path d="M19.49 17.9795H16.51" stroke="currentColor"/>
        <path d="M18.0002 16.5195V19.5095" stroke="currentColor"/>
        </g>
      </>
    ));

export const UserRoundCog: IconComponent = makeIcon('UserRoundCog', (
      <>
        <g>
        <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke="currentColor"/>
        <path d="M19.2101 15.74L15.67 19.2801C15.53 19.4201 15.4 19.68 15.37 19.87L15.18 21.22C15.11 21.71 15.45 22.05 15.94 21.98L17.29 21.79C17.48 21.76 17.75 21.63 17.88 21.49L21.42 17.95C22.03 17.34 22.32 16.63 21.42 15.73C20.53 14.84 19.8201 15.13 19.2101 15.74Z" stroke="currentColor"/>
        <path d="M18.7002 16.25C19.0002 17.33 19.8402 18.17 20.9202 18.47" stroke="currentColor"/>
        <path opacity="0.36" d="M3.40991 22C3.40991 18.13 7.25994 15 11.9999 15C13.0399 15 14.0399 15.15 14.9699 15.43" stroke="currentColor"/>
        </g>
      </>
    ));

export const UserRoundPlus: IconComponent = makeIcon('UserRoundPlus', (
      <>
        <g>
        <g opacity="0.36">
        <path d="M18.5 19.5H14.5" stroke="currentColor"/>
        <path d="M16.5 21.5V17.5" stroke="currentColor"/>
        </g>
        <path opacity="0.36" d="M12.16 10.87C12.06 10.86 11.94 10.86 11.83 10.87C9.44997 10.79 7.55997 8.84 7.55997 6.44C7.54997 3.99 9.53997 2 11.99 2C14.44 2 16.43 3.99 16.43 6.44C16.43 8.84 14.53 10.79 12.16 10.87Z" stroke="currentColor"/>
        <path d="M11.99 21.8097C10.17 21.8097 8.36004 21.3497 6.98004 20.4297C4.56004 18.8097 4.56004 16.1697 6.98004 14.5597C9.73004 12.7197 14.24 12.7197 16.99 14.5597" stroke="currentColor"/>
        </g>
      </>
    ));

export const Users: IconComponent = makeIcon('Users', (
      <>
        <g>
        <path opacity="0.36" d="M17.9976 7.16C17.9376 7.15 17.8676 7.15 17.8076 7.16C16.4276 7.11 15.3276 5.98 15.3276 4.58C15.3276 3.15 16.4776 2 17.9076 2C19.3376 2 20.4876 3.16 20.4876 4.58C20.4776 5.98 19.3776 7.11 17.9976 7.16Z" stroke="currentColor"/>
        <path opacity="0.36" d="M16.9675 14.4402C18.3375 14.6702 19.8475 14.4302 20.9075 13.7202C22.3175 12.7802 22.3175 11.2402 20.9075 10.3002C19.8375 9.59016 18.3075 9.35016 16.9375 9.59016" stroke="currentColor"/>
        <path opacity="0.36" d="M5.96754 7.16C6.02754 7.15 6.09754 7.15 6.15754 7.16C7.53754 7.11 8.63754 5.98 8.63754 4.58C8.63754 3.15 7.48754 2 6.05754 2C4.62754 2 3.47754 3.16 3.47754 4.58C3.48754 5.98 4.58754 7.11 5.96754 7.16Z" stroke="currentColor"/>
        <path opacity="0.36" d="M6.9975 14.4402C5.6275 14.6702 4.1175 14.4302 3.0575 13.7202C1.6475 12.7802 1.6475 11.2402 3.0575 10.3002C4.1275 9.59016 5.6575 9.35016 7.0275 9.59016" stroke="currentColor"/>
        <path d="M12 14.6297C11.94 14.6197 11.87 14.6197 11.81 14.6297C10.43 14.5797 9.32996 13.4497 9.32996 12.0497C9.32996 10.6197 10.48 9.46973 11.91 9.46973C13.34 9.46973 14.49 10.6297 14.49 12.0497C14.48 13.4497 13.38 14.5897 12 14.6297Z" stroke="currentColor"/>
        <path d="M9.08997 17.7794C7.67997 18.7194 7.67997 20.2594 9.08997 21.1994C10.69 22.2694 13.31 22.2694 14.91 21.1994C16.32 20.2594 16.32 18.7194 14.91 17.7794C13.32 16.7194 10.69 16.7194 9.08997 17.7794Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const UsersRound: IconComponent = makeIcon('UsersRound', (
      <>
        <g>
        <path d="M9.16006 10.87C9.06006 10.86 8.94006 10.86 8.83006 10.87C6.45006 10.79 4.56006 8.84 4.56006 6.44C4.56006 3.99 6.54006 2 9.00006 2C11.4501 2 13.4401 3.99 13.4401 6.44C13.4301 8.84 11.5401 10.79 9.16006 10.87Z" stroke="currentColor"/>
        <path opacity="0.36" d="M16.41 4C18.35 4 19.91 5.57 19.91 7.5C19.91 9.39 18.41 10.93 16.54 11C16.46 10.99 16.37 10.99 16.28 11" stroke="currentColor"/>
        <path d="M4.15997 14.56C1.73997 16.18 1.73997 18.82 4.15997 20.43C6.90997 22.27 11.42 22.27 14.17 20.43C16.59 18.81 16.59 16.17 14.17 14.56C11.43 12.73 6.91997 12.73 4.15997 14.56Z" stroke="currentColor"/>
        <path opacity="0.36" d="M18.34 20C19.06 19.85 19.74 19.56 20.3 19.13C21.86 17.96 21.86 16.03 20.3 14.86C19.75 14.44 19.08 14.16 18.37 14" stroke="currentColor"/>
        </g>
      </>
    ));

export const Wallet: IconComponent = makeIcon('Wallet', (
      <>
        <g>
        <path d="M12.66 2.51814L12.63 2.58814L9.72996 9.31814H6.87996C6.19996 9.31814 5.54996 9.45814 4.95996 9.70814L6.70996 5.52814L6.74996 5.42814L6.81996 5.26814C6.83996 5.20814 6.85996 5.14814 6.88996 5.09814C8.19996 2.06814 9.67996 1.37814 12.66 2.51814Z" stroke="currentColor"/>
        <path d="M18.05 9.51856C17.6 9.37856 17.12 9.31855 16.64 9.31855H9.72998L12.63 2.58855L12.66 2.51855C12.81 2.56855 12.95 2.63855 13.1 2.69855L15.31 3.62855C16.54 4.13855 17.4 4.66855 17.92 5.30855C18.02 5.42855 18.1 5.53855 18.17 5.66855C18.26 5.80855 18.33 5.94855 18.37 6.09855C18.41 6.18855 18.44 6.27855 18.46 6.35855C18.73 7.19855 18.57 8.22856 18.05 9.51856Z" stroke="currentColor"/>
        <path d="M21.5217 14.1984V16.1484C21.5217 16.3484 21.5117 16.5484 21.5017 16.7484C21.3117 20.2384 19.3617 21.9984 15.6617 21.9984H7.86172C7.62172 21.9984 7.38172 21.9784 7.15172 21.9484C3.97172 21.7384 2.27172 20.0384 2.06172 16.8584C2.03172 16.6284 2.01172 16.3884 2.01172 16.1484V14.1984C2.01172 12.1884 3.23172 10.4584 4.97172 9.70836C5.57172 9.45836 6.21172 9.31836 6.89172 9.31836H16.6517C17.1417 9.31836 17.6217 9.38836 18.0617 9.51836C20.0517 10.1284 21.5217 11.9884 21.5217 14.1984Z" stroke="currentColor"/>
        <path opacity="0.36" d="M6.71 5.52832L4.96 9.70832C3.22 10.4583 2 12.1883 2 14.1983V11.2683C2 8.42832 4.02 6.05832 6.71 5.52832Z" stroke="currentColor"/>
        <path opacity="0.36" d="M21.5186 11.2677V14.1977C21.5186 11.9977 20.0586 10.1277 18.0586 9.52766C18.5786 8.22766 18.7286 7.20766 18.4786 6.35766C18.4586 6.26766 18.4286 6.17766 18.3886 6.09766C20.2486 7.05766 21.5186 9.02766 21.5186 11.2677Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const WalletCards: IconComponent = makeIcon('WalletCards', (
      <>
        <g>
        <path opacity="0.36" d="M13 9H7" stroke="currentColor"/>
        <path d="M22.0002 10.9702V13.0302C22.0002 13.5802 21.5602 14.0302 21.0002 14.0502H19.0402C17.9602 14.0502 16.9702 13.2602 16.8802 12.1802C16.8202 11.5502 17.0602 10.9602 17.4802 10.5502C17.8502 10.1702 18.3602 9.9502 18.9202 9.9502H21.0002C21.5602 9.9702 22.0002 10.4202 22.0002 10.9702Z" stroke="currentColor"/>
        <path d="M17.48 10.55C17.06 10.96 16.82 11.55 16.88 12.18C16.97 13.26 17.96 14.05 19.04 14.05H21V15.5C21 18.5 19 20.5 16 20.5H7C4 20.5 2 18.5 2 15.5V8.5C2 5.78 3.64 3.88 6.19 3.56C6.45 3.52 6.72 3.5 7 3.5H16C16.26 3.5 16.51 3.50999 16.75 3.54999C19.33 3.84999 21 5.76 21 8.5V9.95001H18.92C18.36 9.95001 17.85 10.17 17.48 10.55Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const Wand2: IconComponent = makeIcon('Wand2', (
      <>
        <g>
        <path opacity="0.36" d="M7.99938 16.11L2.10938 22" stroke="currentColor"/>
        <path d="M13.8305 4.08L15.5505 4.77C16.0005 4.95 16.0005 5.24 15.5505 5.43L13.8305 6.12L13.1405 7.85C12.9605 8.28 12.6605 8.28 12.4805 7.85L11.7905 6.12L10.0705 5.43C9.64055 5.25 9.64055 4.96 10.0705 4.77L11.7905 4.08L12.4805 2.35C12.6605 1.89 12.9605 1.89 13.1405 2.35L13.8305 4.08Z" stroke="currentColor"/>
        <path opacity="0.36" d="M20.3405 9.15001L21.8905 9.77001C22.2905 9.93001 22.2905 10.2 21.8905 10.36L20.3405 10.98L19.7205 12.53C19.5605 12.92 19.2905 12.92 19.1305 12.53L18.5105 10.98L16.9605 10.36C16.5705 10.2 16.5705 9.93001 16.9605 9.77001L18.5105 9.15001L19.1305 7.60001C19.2905 7.19001 19.5605 7.19001 19.7205 7.60001L20.3405 9.15001Z" stroke="currentColor"/>
        <path d="M12.3799 11.85L13.7099 12.38C14.0599 12.52 14.0599 12.75 13.7099 12.89L12.3799 13.42L11.8499 14.75C11.7099 15.09 11.4799 15.09 11.3399 14.75L10.8099 13.42L9.47992 12.89C9.14992 12.75 9.14992 12.52 9.47992 12.38L10.8099 11.85L11.3399 10.52C11.4799 10.17 11.7099 10.17 11.8499 10.52L12.3799 11.85Z" stroke="currentColor"/>
        </g>
      </>
    ));

export const X: IconComponent = makeIcon('X', (
      <>
        <g transform="rotate(45 12 12)">
        <g>
        <path opacity="0.36" d="M6 12H18" stroke="currentColor"/>
        <path d="M12 18V6" stroke="currentColor"/>
        </g>
        </g>
      </>
    ));

export const XCircle: IconComponent = makeIcon('XCircle', (
      <>
        <g>
        <path d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z" stroke="currentColor"/>
        <g opacity="0.36">
        <path d="M9.16992 14.8299L14.8299 9.16992" stroke="currentColor"/>
        <path d="M14.8299 14.8299L9.16992 9.16992" stroke="currentColor"/>
        </g>
        </g>
      </>
    ));

export const Zap: IconComponent = makeIcon('Zap', (
      <>
        <g>
        <path d="M6.0901 13.2809H9.1801V20.4809C9.1801 22.1609 10.0901 22.5009 11.2001 21.2409L18.7701 12.6409C19.7001 11.5909 19.3101 10.7209 17.9001 10.7209H14.8101V3.52087C14.8101 1.84087 13.9001 1.50087 12.7901 2.76087L5.2201 11.3609C4.3001 12.4209 4.6901 13.2809 6.0901 13.2809Z" stroke="currentColor"/>
        </g>
      </>
    ));

