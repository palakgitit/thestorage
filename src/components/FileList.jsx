import { useSelector, useDispatch } from "react-redux";
import { deleteFile, updateFile } from "../features/fileSlice";

const FileList = () => {
    const files = useSelector((state) => state.files.files);
    const dispatch = useDispatch();

    const handleRename = (file) => {
        const newName = prompt("Enter new name", file.name);
        if (newName) {
            dispatch(updateFile({
                id: file.id,
                updates: { name: newName }
            }));
        }
    };

    return (
        <div style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "30px"
        }}>
            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                gap: "20px",
                width: "80%"
            }}>
                {files.map((file) => (
                    <div
                        key={file.id}
                        style={{
                            background: "#fff",
                            padding: "16px",
                            borderRadius: "12px",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                            textAlign: "center"
                        }}
                    >
                 
                        <h3 style={{ marginBottom: "12px" }}>{file.name}</h3>

                     
                        <div style={{ marginBottom: "12px" }}>
                            {file.type.includes("image") ? (
                                <img
                                    src={file.url}
                                    alt=""
                                    style={{
                                        width: "100%",
                                        borderRadius: "8px",
                                        objectFit: "cover"
                                    }}
                                />
                            ) : (
                                <a href={file.url} target="_blank">
                                    Open File
                                </a>
                            )}
                        </div>

                      
                        <div style={{
                            display: "flex",
                            justifyContent: "center",
                            gap: "10px"
                        }}>
                            <button className="btn" onClick={() => handleRename(file)}>
                                Edit
                            </button>

                            <button className="btn" onClick={() => dispatch(deleteFile(file.id))}>
                                Delete
                            </button>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    );
};

export default FileList;