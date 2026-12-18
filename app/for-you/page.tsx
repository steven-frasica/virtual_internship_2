import SelectedBook from "./components/SelectedBook";

export default function ForYouPage() {
  return (
    <main>
      <h1>For you</h1>

      <SelectedBook
        title="The Lean Startup"
        subTitle="How Constant Innovation Creates Radically Successful Businesses"
        author="Eric Ries"
        imageLink="https://firebasestorage.googleapis.com/v0/b/summaristt.appspot.com/o/books%2Fimages%2Fthe-lean-startup.png?alt=media&token=087bb342-71d9-4c07-8b0d-4dd1f06a5aa2"
        audioLink="https://firebasestorage.googleapis.com/v0/b/summaristt.appspot.com/o/books%2Faudios%2Fthe-lean-startup.mp3?alt=media&token=c2f2b1d4-eaf2-4d47-8c8a-7a8fd062a47e"
        subscriptionRequired={true}
      />
    </main>
  )
}