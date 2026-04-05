import chalk from "chalk";

const getTimestamp = () => new Date().toLocaleString();

export const logger = {
    info: (message: string, ...args: any[]) => {
        console.log(
            `${chalk.gray(`[${getTimestamp()}]`)} ${chalk.blue.bold("INFO")}: ${chalk.cyan(message)}`,
            ...args,
        );
    },

    success: (message: string, ...args: any[]) => {
        console.log(
            `${chalk.gray(`[${getTimestamp()}]`)} ${chalk.green.bold("SUCCESS")}: ${chalk.green(message)}`,
            ...args,
        );
    },

    warn: (message: string, ...args: any[]) => {
        console.log(
            `${chalk.gray(`[${getTimestamp()}]`)} ${chalk.black.bgYellow.bold(" WARN ")}: ${chalk.yellow(message)}`,
            ...args,
        );
    },

    error: (message: string, error?: any) => {
        console.error(
            `${chalk.gray(`[${getTimestamp()}]`)} ${chalk.white.bgRed.bold(" ERROR ")}: ${chalk.red(message)}`,
        );
        if (error) {
            console.error(chalk.redBright(error.stack || error));
        }
    },

    debug: (message: string, ...args: any[]) => {
        if (process.env.NODE_ENV !== "production") {
            console.log(
                `${chalk.gray(`[${getTimestamp()}]`)} ${chalk.magenta.italic("DEBUG")}: ${chalk.magenta(message)}`,
                ...args,
            );
        }
    },

    db: (message: string) => {
        console.log(
            `${chalk.gray(`[${getTimestamp()}]`)} ${chalk.cyanBright.bold("DATABASE")}: ${chalk.white(message)}`,
        );
    },
};
