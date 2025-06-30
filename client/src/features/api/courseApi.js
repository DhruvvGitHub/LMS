import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
const BASE_API = "http://localhost:3000/course";

export const courseApi = createApi({
  reducerPath: "courseApi",
  tagTypes: ["Refetch_Creator_Course", "Refetch_Lecture"],
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_API,
    credentials: "include",
  }),
  endpoints: (builder) => ({
    // course API endpoints
    createCourse: builder.mutation({
      query: ({ title, category }) => ({
        url: "",
        method: "POST",
        body: { title, category },
      }),
      invalidatesTags: ["Refetch_Creator_Course"],
    }),
    getSearchCourse: builder.query({
      query: ({searchQuery, categories, sortByPrice}) => {
        // build a query string 
        let queryString = `/search/?query=${encodeURIComponent(searchQuery)}`

        // append category 
        if(categories && categories.length > 0) {
          const categoriesString = categories.map(encodeURIComponent).join(",")
          queryString += `&categories=${categoriesString}`
        }

        // append sort by price if available 
        if(sortByPrice) {
          queryString += `&sortByPrice=${encodeURIComponent(sortByPrice)}`
        }

        return {
          url: queryString,
          method: "GET"
        }
      }
    }),
    getCreatorCourse: builder.query({
      query: () => ({
        url: "/get",
        method: "GET",
      }),
      providesTags: ["Refetch_Creator_Course"],
    }),
    getPublishedCourses: builder.query({
      query: () => ({
        url: "/published-courses",
        method: "GET"
      })
    }),
    editCourse: builder.mutation({
      query: ({ formData, courseId }) => ({
        url: `/edit/${courseId}`,
        method: "PUT",
        body: formData,
      }),
      invalidatesTags: ["Refetch_Creator_Course"],
    }),
    getCourseById: builder.query({
      query: (courseId) => ({
        url: `/get/${courseId}`,
        method: "GET",
      }),
    }),
    publishCourse: builder.mutation({
      query: ({courseId, publishStatus}) => ({
        url: `/${courseId}/?publish=${publishStatus}`,
        method: "PUT",
      }),
    }),


    // Lecture API endpoints
    createLecture: builder.mutation({
      query: ({ title, courseId }) => ({
        url: `/${courseId}/lecture`,
        method: "POST",
        body: { title },
      }),
      invalidatesTags: ["Refetch_Creator_Course"]
    }),
    getCourseLecture: builder.query({
      query: (courseId) => ({
        url: `/${courseId}/lecture`,
        method: "GET",
      }),
      providesTags: ["Refetch_Lecture"],
    }),
    editLecture: builder.mutation({
      query: ({ title, isFreeForPreview, videoInfo, courseId, lectureId }) => ({
        url: `${courseId}/lecture/${lectureId}`,
        method: "POST",
        body: { title, isFreeForPreview, videoInfo },
      }),
      invalidatesTags: ["Refetch_Lecture", "Refetch_Creator_Course"],
    }),
    removeLecture: builder.mutation({
      query: (lectureId) => ({
        url: `/lecture/${lectureId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Refetch_Lecture"],
    }),
    getLectureById: builder.query({
      query: (lectureId) => ({
        url: `/lecture/${lectureId}`,
        method: "GET"
      })
    })
  }),
});

export const {
  useCreateCourseMutation,
  useGetSearchCourseQuery,
  useGetPublishedCoursesQuery,
  useGetCreatorCourseQuery,
  useEditCourseMutation,
  useGetCourseByIdQuery,
  usePublishCourseMutation,

  // lecture 
  useCreateLectureMutation,
  useGetCourseLectureQuery,
  useEditLectureMutation,
  useRemoveLectureMutation,
  useGetLectureByIdQuery
} = courseApi;
