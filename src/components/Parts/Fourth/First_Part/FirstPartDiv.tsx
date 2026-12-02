interface FirstPartDivProps {
    children?: React.ReactNode;
    Title?: string;
    Description?: string;
    }

function FirstPartDiv({ children, Title, Description }: FirstPartDivProps) {
    return (
        <>
        <h1>{Title}</h1>
        <p>{children}</p>
        </>
    )
}
export default FirstPartDiv