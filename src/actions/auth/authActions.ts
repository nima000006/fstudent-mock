"use server";

import { AuthorizeError, signIn, signOut } from "@/auth";

// export const userLogin = async () => {
//   const result = await signIn("credentials", {
//     email: "yubar@gmail.com",
//     password: "S@s12345678",
//     redirectTo: "/",
//   });
//   if (!result || result.error) {
//     return { message: result?.error || "Login failed." };
//   }

//   return { message: "Login successful!" };
// };
export const userLoginWithEmail = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  // const email = formData.get("email");
  // const password = formData.get("password");
  // console.log("password", password);
  // const { email, password } = data;
  try {
    await signIn("email-credential", {
      email,
      password,
      redirect: false,
    });

    // if (!result || result.error) {
    //   return {
    //     isSuccess: false,
    //     message: result?.error || "Login failed.",
    //   };
    // }

    return {
      isSuccess: true,
      message: "login_success",
    };
  } catch (error) {
    if (error instanceof AuthorizeError) {
      return {
        isSuccess: false,
        message: error.problem,
      };
    }
    return {
      isSuccess: false,
      message: {
        message: "unknown_error",
      },
    };
  }
};
export const userLoginWithEmailNew = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  try {
    await signIn("international-email-credential", {
      email,
      password,
      redirect: false,
    });
    const successMessage = "login_success";

    return {
      isSuccess: true,
      message: successMessage,
    };
  } catch (error) {
    if (error instanceof AuthorizeError) {
      return {
        isSuccess: false,
        message: error.problem,
      };
    }
    return {
      isSuccess: false,
      message: {
        message: "unknown_error",
      },
    };
  }
};
export const userLoginWithMobile = async ({
  phone,
  password,
}: {
  phone: string;
  password: string;
}) => {
  // const email = formData.get("email");
  // const password = formData.get("password");
  // console.log("password", password);
  // const { email, password } = data;
  try {
    await signIn("mobile-credential", {
      telegramNumber: phone,
      password,
      redirect: false,
    });

    // if (!result || result.error) {
    //   return {
    //     isSuccess: false,
    //     message: result?.error || "Login failed.",
    //   };
    // }

    return {
      isSuccess: true,
      message: "login_success",
    };
  } catch (error) {
    if (error instanceof AuthorizeError) {
      return {
        isSuccess: false,
        message: error.problem,
      };
    }
    return {
      isSuccess: false,
      message: {
        message: "unknown_error",
      },
    };
  }
};

export const userLoginWithMobileNew = async ({
  mobileNumber,
  regionMobileNumberId,
  password,
}: {
  mobileNumber: string;
  regionMobileNumberId: number;
  password: string;
}) => {
  try {
    const result = await signIn("international-mobile-credential", {
      mobileNumber,
      regionMobileNumberId,
      password,
      redirect: false,
    });

    if (!result || result.error) {
      return {
        isSuccess: false,
        message: result?.error || "login_failed",
      };
    }

    const successMessage = "login_success";

    return {
      isSuccess: true,
      message: successMessage,
    };
  } catch (error) {
    if (error instanceof AuthorizeError) {
      return {
        isSuccess: false,
        message: error.problem,
      };
    }

    return {
      isSuccess: false,
      message: { message: "unknown_error" },
    };
  }
};

export const userLogout = async () => {
  try {
    await signOut({ redirect: false });
    return {
      isSuccess: true,
      message: "logout_success",
    };
  } catch (error) {
    if (error instanceof AuthorizeError) {
      return {
        isSuccess: false,
        message: error.problem,
      };
    }
    return {
      isSuccess: false,
      message: {
        message: "unknown_error",
      },
    };
  }
};
