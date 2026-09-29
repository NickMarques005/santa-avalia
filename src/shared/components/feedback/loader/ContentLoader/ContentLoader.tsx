import BaseLoader from "../BaseLoader";

const ContentLoader = () => (
    <div style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        minHeight: 200,
    }}>
        <BaseLoader color={"#666"} size={28} />
    </div>
);

export default ContentLoader;