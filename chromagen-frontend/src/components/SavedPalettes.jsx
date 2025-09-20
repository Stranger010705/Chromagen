// components/SavedPalettes.jsx - Updated for your backend
import { usePalettes } from '../hooks/usePalettes';

const SavedPalettes = ({ palettes, onLoadPalette, loading }) => {
  const { convertPaletteFormat } = usePalettes();

  const handleLoadPalette = (palette) => {
    const colors = convertPaletteFormat(palette);
    onLoadPalette(colors);
  };

  if (loading) {
    return (
      <div className="bg-white/30 backdrop-blur-md p-8 rounded-xl shadow-2xl max-w-6xl mx-auto mb-6 fade-in-up">
        <h2 className="text-2xl font-semibold mb-6 text-purple-700">Your Saved Palettes</h2>
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto"></div>
          <p className="text-purple-600 mt-4">Loading palettes...</p>
        </div>
      </div>
    );
  }

  if (palettes.length === 0) {
    return (
      <div className="bg-white/30 backdrop-blur-md p-8 rounded-xl shadow-2xl max-w-6xl mx-auto mb-6 fade-in-up">
        <h2 className="text-2xl font-semibold mb-6 text-purple-700">Your Saved Palettes</h2>
        <p className="text-center text-purple-600 py-8">No saved palettes yet. Create your first palette below!</p>
      </div>
    );
  }

  return (
    <div className="bg-white/30 backdrop-blur-md p-8 rounded-xl shadow-2xl max-w-6xl mx-auto mb-6 fade-in-up">
      <h2 className="text-2xl font-semibold mb-6 text-purple-700">Your Saved Palettes ({palettes.length})</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {palettes.map((palette) => (
          <div key={palette.id} className="bg-white/40 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
            {/* Palette Info */}
            <div className="mb-4">
              <h3 className="font-semibold text-lg text-gray-800 truncate">
                {palette.description || `Palette #${palette.id}`}
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                by {palette.user}
              </p>
            </div>

            {/* Image Preview (if exists) */}
            {palette.image && (
              <div className="mb-4">
                <img
                  src={palette.image}
                  alt="Palette inspiration"
                  className="w-full h-32 object-cover rounded-lg"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
            )}

            {/* Color Preview */}
            <div className="flex mb-4 rounded-lg overflow-hidden h-12">
              {[palette.color1, palette.color2, palette.color3, palette.color4, palette.color5]
                .filter(color => color) // Remove null colors
                .map((color, idx) => (
                  <div
                    key={idx}
                    className="flex-1 transition-transform hover:scale-105"
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))
              }
            </div>

            {/* Color Values */}
            <div className="mb-4 text-xs font-mono text-gray-600">
              <div className="flex flex-wrap gap-1">
                {[palette.color1, palette.color2, palette.color3, palette.color4, palette.color5]
                  .filter(color => color)
                  .map((color, idx) => (
                    <span key={idx} className="bg-gray-100 px-2 py-1 rounded">
                      {color}
                    </span>
                  ))
                }
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-500">
                {new Date(palette.created_at).toLocaleDateString()}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleLoadPalette(palette)}
                  className="px-4 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors"
                >
                  Load Palette
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SavedPalettes;