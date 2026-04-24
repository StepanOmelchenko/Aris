import { Spin, Flex } from 'antd';

interface LoaderProps {
  fullPage?: boolean;
}

export const Loader = ({ fullPage = false }: LoaderProps) => {
  const content = (
    <Flex
      align="center"
      justify="center"
      style={{ height: fullPage ? '100vh' : '200px', width: '100%' }}
    >
      <Spin size="large" />
    </Flex>
  );

  return content;
};
