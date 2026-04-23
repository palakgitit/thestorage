import { useDispatch } from "react-redux";
import { addFile } from "../features/fileSlice";
import { CLOUD_NAME, UPLOAD_PRESET } from "../cloudinary/cloudinary";

const UploadFile = () => {
    const dispatch = useDispatch();

    const handleUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const data = new FormData();
        data.append("file", file);
        data.append("upload_preset", UPLOAD_PRESET);

        const res = await fetch(
            `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`,
            {
                method: "POST",
                body: data,
            }
        );

        const result = await res.json();
        console.log(result);

        dispatch(addFile({
            id: result.public_id,
            name: file.name,
            url: result.secure_url,
            type: file.type,
            size: file.size,
            date: new Date().toLocaleString(),
        }));
    };

    return <input type="file" onChange={handleUpload} />;
};

export default UploadFile;