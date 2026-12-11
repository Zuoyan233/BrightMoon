/**
 * Expressive Code 插件 - 在代码块右上角显示语言标签
 */

import type { ExpressiveCodePlugin } from "@expressive-code/core";
import { definePlugin } from "@expressive-code/core";

export function pluginLanguageBadge(): ExpressiveCodePlugin {
	return definePlugin({
		name: "Language Badge",
		hooks: {
			postprocessRenderedBlock: ({ codeBlock, renderData }) => {
				// 把语言信息添加到 .frame 上
				const language = codeBlock.language;
				if (language && renderData.blockAst.properties) {
					renderData.blockAst.properties["data-language"] = language;
				}
			},
		},
		baseStyles: () => `
      .frame[data-language]:not(.has-title):not(.is-terminal) {
        position: relative;
        
        &::after {
          position: absolute;
          z-index: 2;
          right: 0.5rem;
          top: 0.5rem;
          padding: 0.1rem 0.5rem;
          content: attr(data-language);
          font-family: "JetBrains Mono Variable", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
          font-size: 0.75rem;
          font-weight: bold;
          text-transform: uppercase;
          color: var(--btn-content);
          background: var(--btn-regular-bg);
          border-radius: 0.5rem;
          pointer-events: none;
          transition: opacity 0.3s;
          opacity: 0;
        }
        
        @media (hover: hover) {
          &::after {
            opacity: 1;
          }
          &:hover::after {
            opacity: 0;
          }
        }
      }
    `,
	});
}
