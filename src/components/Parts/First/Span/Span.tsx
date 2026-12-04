interface spanArticlesProps{
    children: React.ReactNode;
}

function SpanArticles({children} : spanArticlesProps){
    return(
        <>
        <span style={{display: "inline-block", paddingTop: "100px"}}></span>
        {children}
        </>
    )
}

export default SpanArticles