import OnboardingScreen from "./components/screens/OnboardingScreen"
import RecipeDetailScreen from "./components/screens/RecipeDetailScreen"
import ProfileScreen from "./components/screens/ProfileScreen"
import SplashScreen from "./components/screens/SplashScreen"
import SearchScreen from "./components/screens/SearchScreen"
import ShareScreen from "./components/screens/ShareScreen"
import CalculatorScreen from "./components/screens/CalculatorScreen"
import CartScreen from "./components/screens/CartScreen"
import FoodManagerScreen from "./components/screens/FoodManagerScreen"
import UploadScreen from "./components/screens/UploadScreen"
import QRCodeScreen from "./components/screens/QRCodeScreen"
import RecipeListScreen from "./components/screens/RecipeListScreen"
import CategoryScreen from "./components/screens/CategoryScreen"

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="text-orange-500 text-sm font-medium mb-2 flex items-center justify-center gap-2">
          <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
          HIGH FIDELITY / VISUAL DESIGN
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">All Screens</h1>
        <p className="text-gray-600">Tried to create all screens user centered minimal design.</p>
      </div>

      {/* Grid of Screens - 4x4 layout */}
      <div className="grid grid-cols-4 gap-8 max-w-7xl mx-auto">
        {/* Row 1 */}
        <OnboardingScreen />
        <RecipeDetailScreen />
        <ProfileScreen />
        <SplashScreen />

        {/* Row 2 */}
        <ProfileScreen variant="detailed" />
        <SearchScreen />
        <ShareScreen />
        <CartScreen />

        {/* Row 3 */}
        <FoodManagerScreen />
        <UploadScreen />
        <ProfileScreen variant="social" />
        <CalculatorScreen />

        {/* Row 4 */}
        <ProfileScreen variant="posts" />
        <RecipeListScreen />
        <QRCodeScreen />
        <CategoryScreen />
      </div>
    </div>
  )
}
