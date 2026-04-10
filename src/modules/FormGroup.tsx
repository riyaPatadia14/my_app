import type React from "react"
import styled from '@emotion/styled'
import type { JSX } from "react";


type InnerProps = {
    type?: 'error' | 'warning' | 'success';
};

export const FormGroupInner = styled.div<InnerProps>(({ type }) => ({
  display: "flex",
  flexDirection: "column",
  position: "relative", // ✅ for absolute message
  padding: "10px",
  borderRadius: "6px",
  marginBottom: "10px",

  // 👇 APPLY STYLE TO CHILD INPUT
  "& .form-control": {
    width: "100%",
    padding: "8px",
    borderRadius: "4px",
    border:
      type === "error"
        ? "1px solid #9B111E"
        : type === "warning"
        ? "1px solid #EFBF04"
        : type === "success"
        ? "1px solid #008000"
        : "1px solid #ccc",

    background:
      type === "error"
        ? "#ffe5e5"
        : type === "warning"
        ? "#fff8e1"
        : type === "success"
        ? "#e6f4ea"
        : "#fff",

    ":focus": {
      outline: "none",
       boxShadow: "none",
      borderColor:
        type === "error"
          ? "#9B111E"
          : type === "warning"
          ? "#EFBF04"
          : "#2684FF",
    },
  },
}));

export const HelpToolTip = styled.span();

const Message = styled.span<InnerProps>(({ type }) => ({
  position: "absolute",
  right: 10,
  top: 10,
  fontSize: "12px",
  color:
    type === "error"
      ? "#9B111E"
      : type === "warning"
      ? "#EFBF04"
      : "#008000",
}));

export type FormGroupProps = {
    title: string;
    testId?: string;
    messageType?: 'error' | 'warning' | 'success';
    message?: string;
    toolTipMessage?: string;
    submitted?: boolean;
    children?: JSX.Element | string | JSX.Element[] | null;
    className?: string;
}

export const FormGroup: React.FC<FormGroupProps> = ({
    title,
    testId,
    messageType,
    message,
    toolTipMessage,
    submitted,
    children,
    className
}) => {
    return (
        <>
            <FormGroupInner
                data-testid={testId ? testId : `FormGroup-${title}`}
                className={className}
                type={messageType}
            >
                {title && (
                    <label>{title}
                        {toolTipMessage && (
                            <HelpToolTip
                                data-testid={`help-tooltip-${title}`}
                            >
                                {toolTipMessage}
                            </HelpToolTip>
                        )}
                    </label>
                )}
                {submitted && message && (
                    <Message type={messageType}>
                        {/* <ExclamaionIcon></ExclamaionIcon> */} {message}
                    </Message>
                )}
                {children}
            </FormGroupInner>
        </>
    )
}