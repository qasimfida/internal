const CheckedCircleGray = props => {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g filter="url(#filter0_d_3874_102617)">
        <path
          d="M11 16.75C7.27198 16.75 4.25 13.728 4.25 10C4.25 6.27198 7.27198 3.25 11 3.25C14.728 3.25 17.75 6.27198 17.75 10C17.75 13.728 14.728 16.75 11 16.75ZM10.327 12.7L15.0993 7.92708L14.1448 6.97262L10.327 10.7911L8.41745 8.88153L7.463 9.83598L10.327 12.7Z"
          fill="currentColor"
        />
      </g>
      <defs>
        <filter
          id="filter0_d_3874_102617"
          x="-1"
          y="-1"
          width="24"
          height="24"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.0392157 0 0 0 0 0.0509804 0 0 0 0 0.0784314 0 0 0 0.03 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_3874_102617"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_3874_102617"
            result="shape"
          />
        </filter>
      </defs>
    </svg>
  );
};

export default CheckedCircleGray;
