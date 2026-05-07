import GenericLoader from "../GenericLoader";

const ContentLoader = () => (
    <div style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        minHeight: 200,
    }}>
        <GenericLoader />
    </div>
);

export default ContentLoader;