import { ChangeEvent, ReactNode, useState } from "react";

import { useRouter } from "next/router";

import Box from "@mui/material/Box";

import { LoadingButton } from "@mui/lab";
import MuiCard, { CardProps } from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import FormControl from "@mui/material/FormControl";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import InputLabel from "@mui/material/InputLabel";
import OutlinedInput from "@mui/material/OutlinedInput";
import TextField from "@mui/material/TextField";
import { styled } from "@mui/material/styles";

import EyeOffOutline from "mdi-material-ui/EyeOffOutline";
import EyeOutline from "mdi-material-ui/EyeOutline";

import { FormHelperText } from "@mui/material";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import BlankLayout from "src/@core/layouts/BlankLayout";

import { useLogin } from "@/modules/auth";
import Image from "next/image";
import { CustomNextPage } from "./_app";

interface State {
    password: string;
    showPassword: boolean;
}

const Card = styled(MuiCard)<CardProps>(({ theme }) => ({
    [theme.breakpoints.up("sm")]: { width: "28rem" }
}));

interface FormFields {
    email: string;
    password: string;
}

const LoginPage: CustomNextPage = () => {
    const [values, setValues] = useState<State>({
        password: "",
        showPassword: false
    });

    const router = useRouter();

    const { mutate: login, isLoading } = useLogin();

    const {
        control,
        handleSubmit,
        formState: { errors }
    } = useForm<FormFields>({
        defaultValues: {
            email: "",
            password: ""
        }
    });

    const handleChange = (prop: keyof State) => (event: ChangeEvent<HTMLInputElement>) => {
        setValues({ ...values, [prop]: event.target.value });
    };

    const handleClickShowPassword = () => {
        setValues({ ...values, showPassword: !values.showPassword });
    };

    const onSubmit: SubmitHandler<FormFields> = (data) => {
        login(
            {
                username: data.email,
                password: data.password
            },
            {
                onSuccess() {
                    // If the user was unauthorized, redirect to login
                    // then after login redirect to the same page that the user was navigating
                    const returnURL = router.query.returnURL as string;
                    router.push(returnURL ?? "/");
                }
            }
        );
    };

    return (
        <Box className='content-center'>
            <Card sx={{ zIndex: 1 }}>
                <CardContent sx={{ padding: (theme) => `${theme.spacing(12, 9, 7)} !important` }}>
                    <Box sx={{ mb: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Image
                            src='/images/logos/bdh.jpg'
                            alt=''
                            width={180}
                            height={150}
                            style={{ objectFit: "cover" }}
                        />
                    </Box>

                    <form noValidate autoComplete='off' onSubmit={handleSubmit(onSubmit)}>
                        <Controller
                            rules={{
                                required: "الرجاء إدخال البريد الالكتروني"
                            }}
                            control={control}
                            name='email'
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    autoFocus
                                    fullWidth
                                    id='email'
                                    label='البريد الإلكتروني'
                                    sx={{ marginBottom: 4 }}
                                    error={!!errors.email}
                                    helperText={errors.email?.message}
                                />
                            )}
                        />
                        <FormControl fullWidth sx={{ mb: 4 }}>
                            <Controller
                                rules={{
                                    required: "الرجاء إدخال كلمة السر"
                                }}
                                control={control}
                                name='password'
                                render={({ field }) => (
                                    <FormControl fullWidth sx={{ mb: 4 }} {...field}>
                                        <InputLabel error={!!errors.password} htmlFor='auth-login-password'>
                                            كلمة السر
                                        </InputLabel>
                                        <OutlinedInput
                                            error={!!errors.password}
                                            label='كلمة السر'
                                            value={values.password}
                                            id='auth-login-password'
                                            onChange={handleChange("password")}
                                            type={values.showPassword ? "text" : "password"}
                                            endAdornment={
                                                <InputAdornment position='end'>
                                                    <IconButton
                                                        edge='end'
                                                        onClick={handleClickShowPassword}
                                                        aria-label='toggle password visibility'
                                                    >
                                                        {values.showPassword ? <EyeOutline /> : <EyeOffOutline />}
                                                    </IconButton>
                                                </InputAdornment>
                                            }
                                        />
                                        {errors.password?.message && (
                                            <FormHelperText sx={{ color: "error.main" }}>
                                                {errors.password?.message}
                                            </FormHelperText>
                                        )}
                                    </FormControl>
                                )}
                            />
                        </FormControl>
                        <LoadingButton
                            type='submit'
                            loading={isLoading}
                            fullWidth
                            size='large'
                            variant='contained'
                            sx={{ marginBottom: 7 }}
                        >
                            تسجيل الدخول
                        </LoadingButton>
                    </form>
                </CardContent>
            </Card>
        </Box>
    );
};

LoginPage.getLayout = (page: ReactNode) => <BlankLayout>{page}</BlankLayout>;
LoginPage.guard = "guest";

export default LoginPage;
