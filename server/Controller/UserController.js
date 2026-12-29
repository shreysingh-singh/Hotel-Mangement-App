export const getUserData = async (req, res) => {
  try {
    const { role, recentSearchCities } = req.user;

    return res.status(200).json({
      success: true,
      role,
      recentSearchCities,
    });
  } catch (error) {
    console.error("Get User Data Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const storeRecentSearchCities = async (req, res) => {
  try {
    const { recentSearchCities } = req.body;
    const user = req.user;

    if (!recentSearchCities || typeof recentSearchCities !== "string") {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid city name",
      });
    }

    if (!user.recentSearchCities) {
      user.recentSearchCities = [];
    }

    if (user.recentSearchCities.length < 3) {
      user.recentSearchCities.push(recentSearchCities);
    } else {
      user.recentSearchCities.shift();
      user.recentSearchCities.push(recentSearchCities);
    }

    await user.save();

    return res.status(200).json({
      success: true,
      message: "City Added",
      recentSearchCities: user.recentSearchCities,
    });
  } catch (error) {
    console.error("Store Recent Search Cities Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};