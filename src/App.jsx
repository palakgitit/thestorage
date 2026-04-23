import UploadFile from "./components/UploadFile";
import FileList from "./components/FileList";
import './App.css'

function App() {
    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <h1 className="text-3xl font-bold text-center mb-6">
                📂 Document Manager
            </h1>

            <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow">
                <UploadFile />
                <FileList />
            </div>
        </div>
    );
}


export default App;