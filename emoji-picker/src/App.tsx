import { TextInput } from './components/TextInput';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl text-center">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">
          Emoji Picker Component
        </h1>
        <p className="mb-8 text-gray-600">
          Click the smiley face to open the picker!
        </p>
        <TextInput />
      </div>
    </div>
  );
}

export default App;
