using System.Collections.Generic;
using System.Linq;
using TMPro;
using UnityEngine;
using UnityEngine.UI;
using DG.Tweening;

public class GrillPlacement : MonoBehaviour
{
    public Image MyImage;
    public SpriteRenderer Sprite;
    public TextMeshProUGUI InfoTxt;
    public List<Transform> Spots;
    public bool Active = true;
    public bool visibletest=false;
    public GameObject DoneImg;
    public void Init(Sprite sprite)
    {
        MyImage.sprite = sprite;
    }

    public void Place(Food food)
    {
        Transform spot=Spots.Find(t=>t.childCount==0);
        food.transform.SetParent(spot.transform);
        food.transform.DOLocalMove(Vector3.zero, 0.5f);
        food.transform.DOScale(Vector3.one, 0.5f);
        InfoTxt.text = Spots.Sum(s => s.childCount) + "/3";
        if (Spots.Sum(s=>s.childCount)==3)
            FullGrill();
    }
    private void Update()
    {
        //if(transform.position.y>= -3.720399f&& transform.position.y<= 3.417027f)
    }
    public bool IsVisibleFromCamera( Camera cam)
    {
        if (transform.position.y >= -5 && transform.position.y <= 5)
            return true;
        else
            return false;
        //    Plane[] planes = GeometryUtility.CalculateFrustumPlanes(cam);
        //visibletest = GeometryUtility.TestPlanesAABB(planes, Sprite.bounds);
        //return GeometryUtility.TestPlanesAABB(planes, Sprite.bounds);
    }

  
    public void FullGrill()
    {
        Active = false;
        DoneImg.SetActive(true);
    }

}
