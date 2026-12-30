import React, { useState, useEffect } from "react";
import { ConfigProvider, Flex, Layout, Space, Spin, Typography } from "antd";
import { LoadingOutlined } from "@ant-design/icons";
import Routing from "./Routing";
import HeaderMenu from "./modules/header";
import ScreenWatcher from "./utils/screenWatcher";
import { GLOBAL_STYLE } from "./style/globalStyle";
import { useLoadingState } from "./store/loadingState";
import { useProfile } from "./drafts/profile";
import { usePublications } from "./drafts/publications";
const { Content, Header, Footer } = Layout;
const { Paragraph, Text, Title } = Typography;

const App: React.FC = () => {
  const LAST_UPDATED = __LAST_UPDATED__;
  const isLoading = useLoadingState((state) => state.pending > 0);
  const loadError = useLoadingState((state) => state.error);
  // Pages render only once both data files have loaded.
  const profile = useProfile();
  const publications = usePublications();
  const isReady = profile !== undefined && publications !== undefined;

  return (
    <ConfigProvider theme={GLOBAL_STYLE}>
      <Space orientation="vertical" style={{ width: "100%" }}>
        <Layout className="page-layout">
          <ScreenWatcher />
          <Spin
            fullscreen
            spinning={isLoading}
            indicator={<LoadingOutlined spin />}
            size="large"
          />
          <Header>
            <HeaderMenu></HeaderMenu>
          </Header>
          {loadError ? (
            <Flex justify="center">
              <Text>Loading failed, please retry by refreshing the page.</Text>
            </Flex>
          ) : (
            isReady && <Routing></Routing>
          )}
          <Footer>
            <Text>Last updated: {LAST_UPDATED}. All Rights Reserved.</Text>
            <br />
            <Text>
              If you like{" "}
              <a
                href="https://github.com/ruishizou/minimal-academic-folio"
                target="_blank"
                rel="noreferrer noopener"
              >
                my page's design
              </a> (an older version)
              , feel free to try it yourself!
            </Text>
          </Footer>
        </Layout>
      </Space>
    </ConfigProvider>
  );
};

export default App;
