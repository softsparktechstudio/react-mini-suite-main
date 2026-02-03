import { Styled } from "./styled";

export default function Footer() {
    return (
        <>
            <Styled.Wrapper>
                <Styled.Col>&copy; {new Date().getFullYear()}</Styled.Col>
                <Styled.Col>
                    By <a
                        href=""
                        target="_blank"
                    ></a>
                </Styled.Col>
            </Styled.Wrapper>
        </>
    );
}


