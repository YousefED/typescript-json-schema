enum ButtonType {
    PRIMARY = "primary",
    SECONDARY = "secondary",
}

export interface MyObject {
    button: {
        [ButtonType.PRIMARY]: string;
        [ButtonType.SECONDARY]?: number;
    };
}
