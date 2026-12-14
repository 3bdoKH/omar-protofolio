import {
  siAngular,
  siCloudinary,
  siExpress,
  siGit,
  siGithubactions,
  siJavascript,
  siJest,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPostman,
  siPrisma,
  siReact,
  siReacthookform,
  siReactquery,
  siReactrouter,
  siRedux,
  siStripe,
  siSwagger,
  siTailwindcss,
  siTestinglibrary,
  siTypescript,
  siVercel,
  siVite,
  siZod,
  type SimpleIcon,
} from "simple-icons";

/**
 * Brand marks for the stack strip (simple-icons, CC0). Skills without an
 * official mark in simple-icons (RxJS, MS SQL Server, Apidog…) are left out
 * rather than drawn by hand. Server-only: the paths render to static SVG.
 */
export type SkillIcon = { title: string; path: string };

const icon = ({ title, path }: SimpleIcon, label?: string): SkillIcon => ({
  title: label ?? title,
  path,
});

export const skillIcons: readonly SkillIcon[] = [
  icon(siReact),
  icon(siNextdotjs),
  icon(siTypescript),
  icon(siJavascript),
  icon(siNodedotjs),
  icon(siExpress),
  icon(siPrisma),
  icon(siPostgresql),
  icon(siMongodb),
  icon(siTailwindcss),
  icon(siReactquery, "TanStack Query"),
  icon(siReactrouter),
  icon(siRedux),
  icon(siReacthookform),
  icon(siZod),
  icon(siVite),
  icon(siAngular),
  icon(siJest),
  icon(siTestinglibrary),
  icon(siStripe),
  icon(siCloudinary),
  icon(siSwagger),
  icon(siGit),
  icon(siGithubactions),
  icon(siPostman),
  icon(siVercel),
];
