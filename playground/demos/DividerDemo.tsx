import React from "react";
import { DemoPage } from "../components/DemoPage";
import { Divider, Button, Stack } from "@migpovrap/fox-ui";

const BREADCRUMB_ITEMS = ["Home", "Projects", "Settings"];

export const DividerDemo = () => {
  return (
    <DemoPage title="Divider" description="Documentation and examples for the Divider component.">
      <DemoPage.Card
        title="Horizontal Divider"
        description="Clean separators with optional middle text label.">
        <Stack style={{ maxWidth: 400 }}>
          <Button fullWidth variant="solid" color="primary">
            Continue with SSO
          </Button>
          <Divider label="OR" />
          <Button fullWidth variant="outline">
            Sign in with Email and Password
          </Button>
        </Stack>
      </DemoPage.Card>

      <DemoPage.Card
        title="Vertical Divider"
        description="Inline divider separating elements in headers or toolbars.">
        <Stack direction="row" align="center">
          {BREADCRUMB_ITEMS.map((item, idx) => (
            <React.Fragment key={item}>
              {idx > 0 && <Divider orientation="vertical" />}
              <span>{item}</span>
            </React.Fragment>
          ))}
        </Stack>
      </DemoPage.Card>
    </DemoPage>
  );
};
