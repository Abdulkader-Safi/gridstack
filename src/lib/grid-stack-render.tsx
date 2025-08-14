import { createPortal } from "react-dom";
import { useGridStackContext } from "./grid-stack-context";
import { useGridStackRenderContext } from "./grid-stack-render-context";
import type { GridStackWidget } from "gridstack";
import type { ComponentType } from "react";
import { GridStackWidgetContext } from "./grid-stack-widget-context";

export interface ComponentDataType<T = object> {
	name: string;
	props: T;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type ComponentMap = Record<string, ComponentType<any>>;

function parseWeightMetaToComponentData(
	meta: GridStackWidget,
): ComponentDataType & { error: unknown } {
	let error = null;
	let name = "";
	let props = {};
	try {
		if (meta.content) {
			const result = JSON.parse(meta.content) as {
				name: string;
				props: object;
			};
			name = result.name;
			props = result.props;
		}
	} catch (e) {
		error = e;
	}
	return {
		name,
		props,
		error,
	};
}

export function GridStackRender(props: { componentMap: ComponentMap }) {
	const { _rawWidgetMetaMap } = useGridStackContext();
	const { getWidgetContainer } = useGridStackRenderContext();

	return (
		<>
			{Array.from(_rawWidgetMetaMap.value.entries()).map(([id, meta]) => {
				// Skip sub-grid widgets (they don't have content to render)
				if (meta.subGridOpts) {
					return null;
				}

				const componentData = parseWeightMetaToComponentData(meta);

				const WidgetComponent = props.componentMap[componentData.name];

				// Skip if no component found for this name
				if (!WidgetComponent) {
					return null;
				}

				const widgetContainer = getWidgetContainer(id);

				// Skip rendering if container not ready yet (during initial render)
				if (!widgetContainer) {
					return null;
				}

				return (
					<GridStackWidgetContext.Provider key={id} value={{ widget: { id } }}>
						{createPortal(
							<WidgetComponent {...componentData.props} />,
							widgetContainer,
						)}
					</GridStackWidgetContext.Provider>
				);
			})}
		</>
	);
}
