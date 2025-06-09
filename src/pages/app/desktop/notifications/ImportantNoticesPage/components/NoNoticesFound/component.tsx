import { BaseIcon } from '@/shared-components/icon/BaseIcon';
import * as Styled from './component.styled';

const NoNoticesFound = () => {
  return (
    <Styled.NoNoticesContainer>
      <Styled.IconBox>
        <BaseIcon name="FaBellSlash" size={45} color="#FFFFFF" />
      </Styled.IconBox>

      <Styled.NoNoticesText>Nenhum aviso importante disponível no momento.</Styled.NoNoticesText>
    </Styled.NoNoticesContainer>
  );
};

export default NoNoticesFound;
