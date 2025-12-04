import clsx from "clsx";
import React from "react";

type Props = Record<string, any> & {
  class?: string | string[] | Record<string, boolean>;
  style?: React.CSSProperties;
};

export function cloneSingleChild(
  children: React.ReactNode | React.ReactNode[],
  props?: Props,
  key?: any
): React.ReactNode {
  return React.Children.map(children, (child) => {
    if (React.isValidElement(child) && React.Children.only(children)) {
      const element = child as React.ReactElement<Props>;

      if (element.props.class) {
        props = props ?? {};
        props.class = clsx(element.props.class, props.class);
        props.style = { ...element.props.style, ...props.style };
      }

      return React.cloneElement(element, { ...props, key });
    }
    return child;
  });
}
